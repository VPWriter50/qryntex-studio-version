import { useState } from 'react';
import { Award, CircleDollarSign, CheckCircle2 } from 'lucide-react';
import { INITIAL_SAVINGS_CIRCLES } from '../../data/superappData';
import { ModuleId, SavingsCircle } from '../../types/superapp';
import { formatUsd } from '../../utils/formatters';

interface EcosystemModulesProps {
  activeModule: ModuleId;
  onNotifyActivity: (title: string, amountUsd: number) => void;
}

export function EcosystemModules({
  activeModule,
  onNotifyActivity,
}: EcosystemModulesProps) {
  // 19. Loyalty Cashback state
  const [claimableMrd, setClaimableMrd] = useState(4820.5);
  const [stakedMrd, setStakedMrd] = useState(32500.0);
  const [claimedToast, setClaimedToast] = useState<string | null>(null);

  // 20. Savings Circles state
  const [circles, setCircles] = useState<SavingsCircle[]>(INITIAL_SAVINGS_CIRCLES);

  if (activeModule === 'loyalty-cashback') {
    const mrdPriceUsd = 1.42;
    return (
      <div className="space-y-6">
        {claimedToast && (
          <div className="flex items-center gap-2 rounded-xl border border-[#059669]/30 bg-[#ECFDF5] dark:bg-emerald-500/10 px-4 py-3 text-xs font-medium text-[#059669] dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            <span>{claimedToast}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-5">
            <div className="text-xs text-[#6B7280]">Current Loyalty Tier</div>
            <div className="mt-1.5 flex items-center gap-2 text-xl font-bold text-[#2563EB]">
              <Award className="h-5 w-5" />
              <span>Institutional Gold</span>
            </div>
            <div className="mt-1 text-xs text-[#059669] font-medium">3.50% Rebate on All Rails</div>
          </div>

          <div className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-5">
            <div className="text-xs text-[#6B7280]">Claimable Cashback</div>
            <div className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {claimableMrd.toLocaleString('en-US', { maximumFractionDigits: 2 })} MRD
            </div>
            <div className="mt-1 font-mono text-xs text-[#6B7280]">
              ≈ {formatUsd(claimableMrd * mrdPriceUsd)}
            </div>
          </div>

          <div className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-5 flex flex-col justify-between">
            <div>
              <div className="text-xs text-[#6B7280]">Staked Governance Balance</div>
              <div className="mt-1 font-mono tabular-nums text-xl font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {stakedMrd.toLocaleString('en-US', { maximumFractionDigits: 1 })} MRD
              </div>
            </div>
            <button
              type="button"
              disabled={claimableMrd <= 0}
              onClick={() => {
                const amt = claimableMrd;
                setStakedMrd((s) => s + amt);
                setClaimableMrd(0);
                onNotifyActivity('Claimed & Staked MRD Cashback', amt * mrdPriceUsd);
                setClaimedToast(`Claimed and staked ${amt.toFixed(2)} MRD into Gold Vault`);
                setTimeout(() => setClaimedToast(null), 3200);
              }}
              className="mt-3 h-9 w-full rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 text-xs font-semibold text-white cursor-pointer"
            >
              {claimableMrd > 0 ? 'Claim & Stake MRD' : 'All Rewards Claimed'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 20. Community Savings Circles
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
          Community Savings Circles (Programmable ROSCA)
        </h2>
        <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] mt-0.5">
          Transparent smart-contract rotating savings pools with automated round payouts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {circles.map((c) => (
          <section
            key={c.id}
            className="rounded-xl border border-[#E5E7EB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#111827] p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-xs text-[#2563EB] font-medium">
                  <CircleDollarSign className="h-3.5 w-3.5" />
                  <span>{c.cadence} · Round {c.currentRound}/{c.totalRounds}</span>
                </div>
                <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] mt-1">
                  {c.name}
                </h3>
              </div>
              <div className="text-right">
                <div className="font-mono tabular-nums text-lg font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {formatUsd(c.potUsd)}
                </div>
                <div className="text-[11px] text-[#6B7280]">Pool Pot</div>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-[#E5E7EB] dark:border-[#1E293B] pt-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Contribution / Round</span>
                <span className="font-mono tabular-nums font-semibold">{formatUsd(c.contributionUsd)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Next Scheduled Payout</span>
                <span className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">{c.nextPayoutRecipient}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setCircles((prev) =>
                  prev.map((item) =>
                    item.id === c.id
                      ? {
                          ...item,
                          joined: true,
                          potUsd: item.potUsd + item.contributionUsd,
                        }
                      : item
                  )
                );
                onNotifyActivity(`Circle Contribution (${c.name})`, c.contributionUsd);
              }}
              className="h-10 w-full rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-xs font-semibold text-white cursor-pointer"
            >
              {c.joined
                ? `Contribute Round · ${formatUsd(c.contributionUsd)}`
                : `Join Circle & Contribute ${formatUsd(c.contributionUsd)}`}
            </button>
          </section>
        ))}
      </div>
    </div>
  );
}
