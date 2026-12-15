import { Award, ArrowRight, CheckCircle2, Info, Landmark } from 'lucide-react';
import { DivisionId, LearningCampaign } from '../../../types/qryntex';
import {
  CapabilityBadge,
  HonestBoundaryNotice,
  SectionHeader,
} from '../DesignSystem';
import { CommunityMasteryInfographic } from '../Infographics';

interface CommunityDivisionProps {
  campaigns: LearningCampaign[];
  onToggleCampaign: (id: string) => void;
  onNavigate: (division: DivisionId, subView?: string) => void;
  onOpenGuide: (guideId: string) => void;
}

export function CommunityDivision({
  campaigns,
  onToggleCampaign,
  onNavigate,
  onOpenGuide,
}: CommunityDivisionProps) {
  const completedCount = campaigns.filter((c) => c.completed).length;
  const totalSimPoints = campaigns
    .filter((c) => c.completed)
    .reduce((sum, c) => sum + c.simulatedPoints, 0);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="06. Community · Guided Learning Campaigns & Progress"
        description="Complete non-financial Base Sepolia walkthroughs across all Qryntex divisions. Progress and simulated learning points stay strictly inside your browser."
        capability="LOCAL"
        context="Simulated Points Only · No Monetary Value or Airdrop Promises"
        guideId="community-campaigns"
        onOpenGuide={onOpenGuide}
      />

      <HonestBoundaryNotice
        title="Strict Separation from Financial Value"
        body="Simulated learning points and campaign badges are local educational trackers only. They are not blockchain tokens and carry zero promised future allocations, airdrops, yield, or financial value."
      />

      {/* Visual Mastery Ring & Track Progress Infographic */}
      <CommunityMasteryInfographic campaigns={campaigns} />

      {/* Personal Learning Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Completed Walkthroughs</span>
            <CapabilityBadge status="LOCAL" />
          </div>
          <div className="font-mono tabular-nums text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
            {completedCount} / {campaigns.length}
          </div>
          <div className="text-xs text-[#64748B]">Stored locally in browser session</div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Simulated Learning Points</span>
            <CapabilityBadge status="SIMULATION" />
          </div>
          <div className="font-mono tabular-nums text-2xl font-semibold text-violet-600 dark:text-violet-400">
            {totalSimPoints} pts (Sim)
          </div>
          <div className="text-xs text-[#64748B]">Non-transferable · Zero monetary value</div>
        </div>

        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Community Treasury View</span>
            <CapabilityBadge status="READ ONLY" />
          </div>
          <div className="flex items-center gap-2 font-mono tabular-nums text-xl font-semibold text-[#14B8A6]">
            <Landmark className="h-5 w-5" />
            <span>Testnet Grants Pool</span>
          </div>
          <div className="text-xs text-[#64748B]">Read-only Base Sepolia sample allocation</div>
        </div>
      </div>

      {/* Campaign List */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campaigns.map((camp) => (
          <div
            key={camp.id}
            className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1120] p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#3B82F6]">
                  <Award className="h-3.5 w-3.5" />
                  <span>
                    {camp.id} · {camp.difficulty} · {camp.duration}
                  </span>
                </span>
                <CapabilityBadge
                  status={camp.completed ? 'LIVE' : 'LOCAL'}
                  context={`${camp.simulatedPoints} sim pts`}
                />
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {camp.title}
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {camp.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E2E8F0] dark:border-[#1E293B]">
              <button
                type="button"
                onClick={() => onNavigate(camp.divisionTarget, camp.subViewTarget)}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-3 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
              >
                <span>Open Target Workflow</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onToggleCampaign(camp.id)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                  camp.completed
                    ? 'border-teal-500/40 bg-teal-500/10 text-teal-700 dark:text-teal-300'
                    : 'border-[#E2E8F0] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{camp.completed ? 'Completed (Local)' : 'Mark Completed'}</span>
              </button>
            </div>
          </div>
        ))}
      </section>

      <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0B1120] p-4 flex items-start gap-2.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
        <Info className="h-4 w-4 text-[#3B82F6] shrink-0 mt-0.5" />
        <span>
          Community Treasury Visibility (`READ ONLY`): Sample Base Sepolia testnet grant allocations are displayed strictly for educational governance walkthroughs and do not represent live capital pools.
        </span>
      </div>
    </div>
  );
}
