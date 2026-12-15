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
  CheckCircle2,
  Coins,
  Copy,
  ExternalLink,
  Flame,
  Heart,
  MessageCircle,
  Repeat2,
  SearchCode,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Vote,
} from 'lucide-react';
import { CORE_CONTRACTS, formatDisplayFiat } from '../../lib/config';
import {
  CAMPAIGN_TRACKS,
  SEED_SOCIAL_ENGAGEMENTS,
  SEED_SOCIAL_FOLLOWS,
  SEED_SOCIAL_POSTS,
  TRANSPARENCY_SERIES,
} from '../../lib/mock/seedData';
import { LedgerTx, RouteId, SocialPlatform } from '../../types/onchainone';
import { useOnChainOneStore } from '../../store/useOnChainOneStore';

export function QuestsReferralsModule() {
  const {
    identity,
    quests,
    socialFollows: rawFollows,
    socialEngagements: rawEngagements,
    socialPosts: rawPosts,
    adminConfig,
    claimedTrackBadges,
    seasonPoints,
    referralCount,
    transactions,
    privacyPrefs,
    stakedOco,
    navigate,
    claimCampaignBadge,
    verifySocialFollow,
    logSocialEngagement,
    engageSocialPost,
    claimSocialCommunityBadge,
    simulateReferralCompletion,
    addToast,
  } = useOnChainOneStore();

  const socialFollows = rawFollows?.length ? rawFollows : SEED_SOCIAL_FOLLOWS;
  const socialEngagements = rawEngagements?.length ? rawEngagements : SEED_SOCIAL_ENGAGEMENTS;
  const socialPosts = rawPosts?.length ? rawPosts : SEED_SOCIAL_POSTS;
  const socialEnabled = adminConfig.socialTasksEnabled ?? true;

  const [handleInputs, setHandleInputs] = useState<Record<string, string>>(() =>
    Object.fromEntries(socialFollows.map((f) => [f.id, f.userHandle || `@${identity.username.split('.')[0]}`]))
  );
  const [postComments, setPostComments] = useState<Record<string, string>>({});
  const [quickCommentNote, setQuickCommentNote] = useState('');

  const refUrl = `https://onchainone.test/?ref=${identity.username}`;
  const completedCount = quests.filter((q) => q.completed).length;
  const followsDoneCount = socialFollows.filter((f) => f.verified).length;
  const engMetCount = socialEngagements.filter((e) => e.count >= e.minRequired).length;
  const totalEngagementActions = socialEngagements.reduce((s, e) => s + e.count, 0);
  const socialBadgeClaimed = claimedTrackBadges.includes('TRK-SOCIAL');
  const allSocialRequirementsMet =
    followsDoneCount === socialFollows.length && engMetCount === socialEngagements.length;

  const totalUnits =
    quests.length + CAMPAIGN_TRACKS.length + socialFollows.length + socialEngagements.length + 1;
  const completedUnits =
    completedCount +
    claimedTrackBadges.filter((id) => id !== 'TRK-SOCIAL').length +
    followsDoneCount +
    engMetCount +
    (socialBadgeClaimed ? 1 : 0);
  const campaignPct = Math.min(100, Math.round((completedUnits / totalUnits) * 100));

  // Live step verification derived from real store activity
  function isStepDone(route: RouteId): boolean {
    if (route === 'faucet') return transactions.some((t) => t.type === 'Faucet');
    if (route === 'send-pay') return transactions.some((t) => t.type === 'Transfer');
    if (route === 'freelancer') return transactions.some((t) => t.type === 'Escrow Release' || t.type === 'Escrow Fund');
    if (route === 'payroll') return transactions.some((t) => t.type === 'Payroll' || t.type === 'Stream Claim');
    if (route === 'remittance') return transactions.some((t) => t.type === 'Remittance');
    if (route === 'dex') return transactions.some((t) => t.type === 'DEX Swap');
    if (route === 'onboarding') return identity.humanScore >= 80;
    if (route === 'oco-token') return stakedOco > 0;
    if (route === 'explorer') return transactions.length > 4;
    if (route === 'tax') return transactions.length > 2;
    return quests.some((q) => q.completed && q.targetRoute === route);
  }

  function platformMeta(p: SocialPlatform) {
    if (p === 'twitter') return { name: 'X (Twitter)', mark: '𝕏', accent: '#0F172A', lightBg: 'bg-slate-900 text-white' };
    if (p === 'telegram') return { name: 'Telegram', mark: 'TG', accent: '#0284C7', lightBg: 'bg-sky-600 text-white' };
    return { name: 'LinkedIn', mark: 'in', accent: '#0A66C2', lightBg: 'bg-blue-700 text-white' };
  }

  return (
    <div className="space-y-6">
      {/* Genesis Testnet Campaign Hero Banner — Zero-Pill Kicker */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-teal-600 p-6 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[11px] font-mono text-indigo-100">
              Season 1 · Genesis Testnet Campaign · Zero Financial Value · Handle Visibility: {privacyPrefs.leaderboardOptIn ? 'Public' : 'Private'}
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Genesis Testnet Campaign, Social Tasks & Verified Referrals
            </h1>
            <p className="text-xs text-indigo-100 leading-relaxed">
              Complete 4 product tracks, follow us on Twitter/X, Telegram & LinkedIn, and regularly like, repost & comment (3x+ minimum) across all 14 global regions to earn Season Points and Genesis Badges.
            </p>
            <div className="pt-1 space-y-1">
              <div className="flex flex-wrap justify-between gap-2 text-[11px] font-mono tabular-nums">
                <span>Campaign Completion (Product + Social)</span>
                <span>
                  {campaignPct}% · Badges: {claimedTrackBadges.length}/{CAMPAIGN_TRACKS.length + 1} · Social Actions: {totalEngagementActions}
                </span>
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

      {/* SOCIAL TASKS: Follow Channels + Recurring 3x+ Like / Repost / Comment */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Users className="h-4 w-4 text-indigo-600 dark:text-teal-400" />
              <span>Community Social Tasks · Follow & Engage Regularly (3x+ Target)</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Follow OnChainOne on X (Twitter), Telegram, and LinkedIn, then like, repost, and comment regularly—hit at least 3 times each to unlock milestone bonuses and keep going beyond 3x for recurring points.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono tabular-nums shrink-0">
            <span className="text-slate-600 dark:text-slate-300">
              Channels {followsDoneCount}/{socialFollows.length}
            </span>
            <span className="text-slate-300 dark:text-slate-700">·</span>
            <span className="text-teal-600 dark:text-teal-400 font-bold">
              3x+ Goals {engMetCount}/{socialEngagements.length}
            </span>
          </div>
        </div>

        {!socialEnabled && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs font-medium text-amber-900 dark:text-amber-200">
            Social tasks are currently paused by the Admin Control Center. Existing points and counts remain safely saved.
          </div>
        )}

        {/* Part A: Follow Channels (Twitter, Telegram, LinkedIn) */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
            Step 1 · Follow Official Channels (+100 pts each)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {socialFollows.map((item) => {
              const meta = platformMeta(item.platform);
              const draftHandle = handleInputs[item.id] ?? item.userHandle ?? '';
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-9 w-9 rounded-xl ${meta.lightBg} text-sm font-bold flex items-center justify-center shrink-0`}
                        >
                          {meta.mark}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {meta.name}
                          </div>
                          <div className="font-mono text-[11px] text-indigo-600 dark:text-teal-400 truncate max-w-[160px]">
                            {item.channelHandle}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono tabular-nums text-[11px] font-bold text-teal-600 dark:text-teal-400 shrink-0">
                        {item.verified ? 'Verified' : `+${item.points} pts`}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>Open {meta.name}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      {item.verified && item.verifiedAt && (
                        <span className="font-mono text-[10.5px] text-teal-600 dark:text-teal-400">
                          ✓ {item.userHandle}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={draftHandle}
                        onChange={(e) =>
                          setHandleInputs((prev) => ({ ...prev, [item.id]: e.target.value }))
                        }
                        placeholder={`Your ${meta.name} handle`}
                        aria-label={`Your ${meta.name} handle`}
                        className="flex-1 min-w-0 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-xs font-mono"
                      />
                      <button
                        type="button"
                        disabled={!socialEnabled}
                        onClick={() => verifySocialFollow(item.id, draftHandle)}
                        className={`h-8 rounded-lg px-3 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
                          item.verified
                            ? 'bg-teal-600 hover:bg-teal-700 text-white'
                            : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                        }`}
                      >
                        {item.verified ? 'Update' : 'Verify Follow'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part B: Recurring Like, Repost & Comment Tracker (3x Minimum & Unlimited Regular Rewards) */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Step 2 · Like, Repost & Comment Regularly (At Least 3 Times & More)
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              3/3 unlocks milestone bonus · 4x, 5x+ keeps awarding recurring points
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {socialEngagements.map((eng) => {
              const metMin = eng.count >= eng.minRequired;
              const Icon =
                eng.kind === 'like' ? Heart : eng.kind === 'repost' ? Repeat2 : MessageCircle;
              const accentText =
                eng.kind === 'like'
                  ? 'text-rose-600 dark:text-rose-400'
                  : eng.kind === 'repost'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-indigo-600 dark:text-cyan-400';
              const barColor =
                eng.kind === 'like'
                  ? 'bg-rose-500'
                  : eng.kind === 'repost'
                  ? 'bg-emerald-500'
                  : 'bg-indigo-500';
              return (
                <div
                  key={eng.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Icon className={`h-4 w-4 ${accentText} shrink-0`} />
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {eng.title}
                        </span>
                      </div>
                      <span className={`font-mono tabular-nums text-xs font-bold ${accentText} shrink-0`}>
                        {eng.count}/{eng.minRequired}+
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {eng.description}
                    </p>

                    {/* 3-step minimum milestone progress segments */}
                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      {[1, 2, 3].map((stepNum) => (
                        <div
                          key={stepNum}
                          className={`h-2 rounded-full transition-colors ${
                            eng.count >= stepNum
                              ? barColor
                              : 'bg-slate-200 dark:bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500">
                      <span>
                        {metMin ? (
                          <span className="text-teal-600 dark:text-teal-400 font-bold inline-flex items-center gap-1">
                            <Flame className="h-3 w-3" />
                            Min 3x Met ({eng.count} total)
                          </span>
                        ) : (
                          <span>{eng.minRequired - eng.count} more for +{eng.milestoneBonusPts} bonus</span>
                        )}
                      </span>
                      <span>+{eng.pointsPerAction} pts/action</span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                    {eng.kind === 'comment' && (
                      <input
                        type="text"
                        value={quickCommentNote}
                        onChange={(e) => setQuickCommentNote(e.target.value)}
                        placeholder="Optional comment / feedback link or note..."
                        aria-label="Comment feedback note"
                        className="w-full h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-xs"
                      />
                    )}
                    <button
                      type="button"
                      disabled={!socialEnabled}
                      onClick={() => {
                        if (eng.kind === 'comment') {
                          logSocialEngagement('comment', quickCommentNote.trim() || 'Community thread reply');
                          setQuickCommentNote('');
                        } else {
                          logSocialEngagement(eng.kind);
                        }
                      }}
                      className="w-full h-8 rounded-lg bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>
                        {metMin
                          ? `Log Extra ${eng.kind === 'like' ? 'Like' : eng.kind === 'repost' ? 'Repost' : 'Comment'} (+${eng.pointsPerAction} pts)`
                          : `Log ${eng.kind === 'like' ? 'Like' : eng.kind === 'repost' ? 'Repost' : 'Comment'} #${eng.count + 1} (+${eng.pointsPerAction} pts)`}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part C: Official Posts Feed for Direct Like / Repost / Comment */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
            Step 3 · Engage Directly on Featured Campaign Posts (Counts Toward 3x+ Goals)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {socialPosts.map((post) => {
              const meta = platformMeta(post.platform);
              const draftComment = postComments[post.id] ?? '';
              return (
                <div
                  key={post.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500">
                        <span className="font-bold text-slate-800 dark:text-slate-200">{meta.name}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.publishedAt}</span>
                      </div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm">
                        {post.title}
                      </div>
                    </div>
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>View</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{post.excerpt}</p>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={!socialEnabled || post.likedByMe}
                      onClick={() => engageSocialPost(post.id, 'like')}
                      className={`h-8 rounded-lg px-3 font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default ${
                        post.likedByMe
                          ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30'
                          : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-rose-400'
                      }`}
                    >
                      <Heart className="h-3.5 w-3.5" />
                      <span>{post.likedByMe ? 'Liked' : 'Like (+30)'}</span>
                    </button>

                    <button
                      type="button"
                      disabled={!socialEnabled || post.repostedByMe}
                      onClick={() => engageSocialPost(post.id, 'repost')}
                      className={`h-8 rounded-lg px-3 font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default ${
                        post.repostedByMe
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                          : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-400'
                      }`}
                    >
                      <Repeat2 className="h-3.5 w-3.5" />
                      <span>{post.repostedByMe ? 'Reposted' : 'Repost (+40)'}</span>
                    </button>
                  </div>

                  {post.commentedByMe ? (
                    <div className="rounded-lg bg-teal-500/10 border border-teal-500/25 px-3 py-2 text-[11px] text-teal-800 dark:text-teal-200">
                      <span className="font-bold">✓ Commented:</span> "{post.myCommentNote}"
                    </div>
                  ) : (
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={draftComment}
                        onChange={(e) =>
                          setPostComments((prev) => ({ ...prev, [post.id]: e.target.value }))
                        }
                        placeholder="Write a comment on this post..."
                        aria-label={`Comment on ${post.title}`}
                        className="flex-1 min-w-0 h-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 text-xs"
                      />
                      <button
                        type="button"
                        disabled={!socialEnabled}
                        onClick={() => {
                          engageSocialPost(post.id, 'comment', draftComment);
                          if (draftComment.trim()) {
                            setPostComments((prev) => ({ ...prev, [post.id]: '' }));
                          }
                        }}
                        className="h-8 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3 font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                      >
                        <Send className="h-3 w-3" />
                        <span>Comment (+50)</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Community Voice Badge Bar */}
        <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/50 bg-indigo-500/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs">
            <Award className="h-5 w-5 text-amber-500 shrink-0" />
            <div>
              <div className="font-bold text-slate-900 dark:text-white">
                Genesis Community Voice Badge (+250 Bonus Season Points)
              </div>
              <div className="text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                Checklist: Follows {followsDoneCount}/{socialFollows.length} · Like/Repost/Comment 3x+ Goals {engMetCount}/{socialEngagements.length}
              </div>
            </div>
          </div>
          {socialBadgeClaimed ? (
            <span className="inline-flex items-center gap-1 rounded-lg bg-teal-500/15 text-teal-700 dark:text-teal-300 px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0">
              <CheckCircle2 className="h-4 w-4" />
              Community Badge Claimed
            </span>
          ) : (
            <button
              type="button"
              disabled={!allSocialRequirementsMet || !socialEnabled}
              onClick={claimSocialCommunityBadge}
              className="h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {allSocialRequirementsMet
                ? 'Claim Community Badge (+250)'
                : 'Complete Follows & 3x+ Tasks to Claim'}
            </button>
          )}
        </div>
      </div>

      {/* 4-Track Genesis Campaign Grid with Live Step Checkmarks */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Sparkles className="h-4 w-4 text-indigo-500" />
            <span>4-Track Genesis Testnet Campaign</span>
          </div>
          <span className="text-xs text-slate-500 font-mono">14 Regions Eligible · No Restrictions</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CAMPAIGN_TRACKS.map((track) => {
            const isClaimed = claimedTrackBadges.includes(track.id);
            const doneCount = track.steps.filter((s) => isStepDone(s.route)).length;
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
                      className="rounded-lg px-2.5 py-1 text-[11px] font-mono tabular-nums font-bold text-white shrink-0"
                      style={{ backgroundColor: track.color }}
                    >
                      {doneCount}/{track.steps.length} · +{track.rewardPts} pts
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    {track.steps.map((st, idx) => {
                      const done = isStepDone(st.route);
                      return (
                        <div
                          key={st.label}
                          className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 px-3 py-2 text-xs"
                        >
                          <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                            <CheckCircle2
                              className={`h-3.5 w-3.5 shrink-0 ${
                                done ? 'text-teal-500' : 'text-slate-300 dark:text-slate-600'
                              }`}
                            />
                            <span>
                              {idx + 1}. {st.label}
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => navigate(st.route)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-teal-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{done ? 'Revisit' : 'Go & Test'}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      );
                    })}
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
                className="flex-1 h-9 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" /> Copy Link
              </button>
              <button
                type="button"
                onClick={simulateReferralCompletion}
                className="flex-1 h-9 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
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
        <div className="text-[11px] font-mono text-cyan-100 mb-1">
          Open Testnet Telemetry · Sybil-Filtered Metrics · Base Sepolia Sim
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight">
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
            <div className="text-[11px] font-mono text-emerald-100">
              Utility & Governance Only · No Token Sale · Zero Monetary Value
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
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
                        className="h-8 rounded-lg bg-teal-600 hover:bg-teal-700 text-white px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Vote For
                      </button>
                      <button
                        type="button"
                        onClick={() => voteOnProposal(p.id, 'Against')}
                        className="h-8 rounded-lg border border-slate-300 dark:border-slate-700 px-3 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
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
  const { blocks, transactions, selectedExplorerTxHash, displayCurrency } = useOnChainOneStore();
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
            <div className="text-[11px] font-mono text-slate-300">
              In-Browser Simulated Block Indexer · Chain ID 84532 · Shared Core Registry
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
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
                    {tx.amount} {tx.asset} (≈ {formatDisplayFiat(tx.inrEquivalent, displayCurrency)})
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
