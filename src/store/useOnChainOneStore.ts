import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  AssetSymbol,
  DEFAULT_REGION_RULES,
  FeatureStatus,
  normalizeRegionCode,
  RegionCode,
  toInr,
} from '../lib/config';
import {
  BlockRecord,
  DexOrder,
  FreelancerJob,
  GovernanceProposal,
  Guardian,
  LedgerTx,
  LiquidityPool,
  MarketListing,
  MerchantOrder,
  MerchantProduct,
  MerchantSubscription,
  PaymentLink,
  PayrollApproval,
  QuestItem,
  RemittanceTransfer,
  RouteId,
  SalaryStream,
  SavingsCircle,
  SavingsVault,
  ScheduledPayment,
  SubAccount,
  SupplyChainInvoice,
  SyntheticHolding,
  TeamMember,
  UserIdentity,
  WebhookLog,
} from '../types/onchainone';
import {
  REMITTANCE_CORRIDORS,
  SEED_BALANCES,
  SEED_BLOCKS,
  SEED_DEX_ORDERS,
  SEED_GUARDIANS,
  SEED_IDENTITY,
  SEED_JOBS,
  SEED_MARKETS,
  SEED_MERCHANT_ORDERS,
  SEED_MERCHANT_PRODUCTS,
  SEED_PAYMENT_LINKS,
  SEED_PAYROLL_APPROVALS,
  SEED_POOLS,
  SEED_PROPOSALS,
  SEED_QUESTS,
  SEED_REMITTANCES,
  SEED_SAVINGS_CIRCLES,
  SEED_SCHEDULED_PAYMENTS,
  SEED_STREAMS,
  SEED_SUBACCOUNTS,
  SEED_SUBSCRIPTIONS,
  SEED_SUPPLY_CHAIN_INVOICES,
  SEED_SYNTH_HOLDINGS,
  SEED_TEAM_MEMBERS,
  SEED_TRANSACTIONS,
  SEED_VAULTS,
  SEED_WEBHOOKS,
} from '../lib/mock/seedData';
import {
  addLiquidity as chainAddLiquidity,
  buildSimulatedTx,
  claimFaucet as chainClaimFaucet,
  createAccount as chainCreateAccount,
  createEscrow as chainCreateEscrow,
  openDispute as chainOpenDispute,
  releaseMilestone as chainReleaseMilestone,
  stream as chainStream,
  swap as chainSwap,
  transfer as chainTransfer,
} from '../lib/chain/adapter';

export interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'warning' | 'error';
}

interface OnChainOneState {
  darkMode: boolean;
  sidebarCollapsed: boolean;
  activeRoute: RouteId;
  selectedExplorerTxHash: string | null;
  incidentBanner: string | null;
  connectRealTestnetFlag: boolean;

  identity: UserIdentity;
  balances: Record<AssetSymbol, number>;
  dailySpendingLimitInr: number;
  dailySpentInr: number;
  allowlistHandles: string[];
  lastFaucetClaimMs: number;

  blocks: BlockRecord[];
  transactions: LedgerTx[];
  paymentLinks: PaymentLink[];
  scheduledPayments: ScheduledPayment[];
  vaults: SavingsVault[];
  subAccounts: SubAccount[];
  guardians: Guardian[];

  jobs: FreelancerJob[];
  arbitratorStakedOco: number;

  teamMembers: TeamMember[];
  streams: SalaryStream[];
  payrollApprovals: PayrollApproval[];

  merchantProducts: MerchantProduct[];
  merchantOrders: MerchantOrder[];
  webhooks: WebhookLog[];
  subscriptions: MerchantSubscription[];

  remittances: RemittanceTransfer[];
  pools: LiquidityPool[];
  dexOrders: DexOrder[];
  markets: MarketListing[];

  synthCashTusd: number;
  synthHoldings: SyntheticHolding[];
  supplyInvoices: SupplyChainInvoice[];
  creditConsents: { lenderName: string; purpose: string; allowed: boolean }[];
  circles: SavingsCircle[];

  quests: QuestItem[];
  claimedTrackBadges: string[];
  seasonPoints: number;
  referralCount: number;
  stakedOco: number;
  proposals: GovernanceProposal[];

  regionFlags: typeof DEFAULT_REGION_RULES;
  sanctionsBlockedList: string[];
  toasts: ToastItem[];

  // UI & Settings actions
  setDarkMode: (dark: boolean) => void;
  toggleSidebar: () => void;
  navigate: (route: RouteId, explorerTxHash?: string | null) => void;
  setRegion: (region: RegionCode) => void;
  setDailyLimitInr: (limit: number) => void;
  setIncidentBanner: (msg: string | null) => void;
  toggleRealTestnetFlag: () => void;
  updateRegionFlag: (region: RegionCode, key: 'fiatOnRamp' | 'remittanceOffRamp' | 'dexSwap' | 'savingsCircles' | 'paperTrading', val: FeatureStatus) => void;
  addToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;

  // Core chain-backed actions
  completeOnboarding: (params: { contact: string; username: string; region: RegionCode; humanScore: number }) => Promise<void>;
  claimDailyFaucet: () => Promise<void>;
  sendTransfer: (params: { to: string; asset: AssetSymbol; amount: number; memo?: string }) => Promise<boolean>;
  createPaymentLink: (title: string, amount: number, asset: AssetSymbol) => void;
  payPaymentLink: (id: string) => Promise<void>;
  addScheduledPayment: (toHandle: string, amount: number, asset: AssetSymbol, cadence: 'Weekly' | 'Monthly') => void;
  depositVault: (vaultId: string, amount: number) => Promise<void>;
  approveSubAccountRequest: (subId: string) => void;
  addGuardian: (name: string, handle: string) => void;
  toggleAllowlist: (handle: string) => void;

  // Freelancer & Escrow
  createJob: (title: string, freelancerHandle: string, budget: number, asset: AssetSymbol) => void;
  fundMilestone: (jobId: string, milestoneId: string) => Promise<void>;
  deliverMilestone: (jobId: string, milestoneId: string, note: string) => void;
  releaseMilestoneAction: (jobId: string, milestoneId: string, pct?: number) => Promise<void>;
  openJobDispute: (jobId: string, reason: string) => Promise<void>;
  stakeArbitratorOco: (amount: number) => Promise<void>;
  voteOnDispute: (jobId: string, side: 'Client' | 'Freelancer') => void;
  rateFreelancer: (jobId: string, stars: number) => void;

  // Payroll & Treasury
  addTeamMember: (name: string, handle: string, role: string, splitPct: number, monthlySalary: number, asset: AssetSymbol) => void;
  runPayrollBatch: () => Promise<void>;
  approvePayrollItem: (approvalId: string) => Promise<void>;
  startStream: (recipientHandle: string, recipientName: string, asset: AssetSymbol, totalAmount: number) => Promise<void>;
  claimStream: (streamId: string) => Promise<void>;

  // Merchant
  addMerchantProduct: (name: string, description: string, price: number, asset: AssetSymbol) => void;
  buyMerchantProduct: (productId: string) => Promise<void>;
  refundMerchantOrder: (orderId: string) => Promise<void>;
  advanceSubscriptionDunning: (subId: string) => void;

  // Remittance
  executeRemittance: (corridorId: string, sendAmount: number, recipientHandle: string) => Promise<void>;

  // DEX & Markets
  executeDexSwap: (fromAsset: AssetSymbol, toAsset: AssetSymbol, amountIn: number, amountOut: number, routeLabel: string) => Promise<void>;
  addDexLiquidity: (poolId: string, amountA: number) => Promise<void>;
  removeDexLiquidity: (poolId: string) => Promise<void>;
  placeDexOrder: (kind: 'Limit' | 'DCA', fromAsset: AssetSymbol, toAsset: AssetSymbol, amountIn: number, targetPrice: number) => void;
  submitMarketListing: (symbol: string, name: string, about: string) => void;

  // Paper Trading, Supply Chain, Credit, Circles
  tradeSynthetic: (symbol: string, side: 'Buy' | 'Sell', units: number, priceUsd: number) => void;
  createSupplyInvoice: (buyerHandle: string, faceValueTusd: number, discountPriceTusd: number, dueDate: string) => Promise<void>;
  fundSupplyInvoice: (invoiceId: string) => Promise<void>;
  settleSupplyInvoice: (invoiceId: string) => Promise<void>;
  toggleCreditConsent: (lenderName: string) => void;
  createCircle: (name: string, contribution: number, asset: AssetSymbol) => void;
  joinCircle: (circleId: string) => void;
  contributeToCircle: (circleId: string) => Promise<void>;

  // Quests, Campaign, OCO, Reset
  completeQuest: (questId: string) => void;
  claimCampaignBadge: (trackId: string, badgeName: string, bonusPts: number) => void;
  simulateReferralCompletion: () => void;
  stakeOcoTokens: (amount: number) => Promise<void>;
  voteOnProposal: (proposalId: string, choice: 'For' | 'Against') => Promise<void>;
  resetDemoData: () => void;
}

function appendTx(
  state: OnChainOneState,
  tx: LedgerTx,
  blockNumber: number
): Partial<OnChainOneState> {
  const existingBlock = state.blocks.find((b) => b.number === blockNumber);
  const nextBlocks = existingBlock
    ? state.blocks.map((b) =>
        b.number === blockNumber ? { ...b, txCount: b.txCount + 1 } : b
      )
    : [
        {
          number: blockNumber,
          hash: `0x${tx.txHash.slice(2, 42)}`,
          timestamp: tx.timestamp,
          txCount: 1,
          gasUsed: 'Sponsored',
        },
        ...state.blocks,
      ];
  return {
    blocks: nextBlocks.slice(0, 40),
    transactions: [tx, ...state.transactions].slice(0, 120),
  };
}

export const useOnChainOneStore = create<OnChainOneState>()(
  persist(
    (set, get) => ({
      darkMode: false,
      sidebarCollapsed: false,
      activeRoute: 'home',
      selectedExplorerTxHash: null,
      incidentBanner: null,
      connectRealTestnetFlag: false,

      identity: SEED_IDENTITY,
      balances: SEED_BALANCES,
      dailySpendingLimitInr: 150000,
      dailySpentInr: 180,
      allowlistHandles: ['ananya.design', 'chaishop.demo', 'dubai.sender'],
      lastFaucetClaimMs: 0,

      blocks: SEED_BLOCKS,
      transactions: SEED_TRANSACTIONS,
      paymentLinks: SEED_PAYMENT_LINKS,
      scheduledPayments: SEED_SCHEDULED_PAYMENTS,
      vaults: SEED_VAULTS,
      subAccounts: SEED_SUBACCOUNTS,
      guardians: SEED_GUARDIANS,

      jobs: SEED_JOBS,
      arbitratorStakedOco: 500,

      teamMembers: SEED_TEAM_MEMBERS,
      streams: SEED_STREAMS,
      payrollApprovals: SEED_PAYROLL_APPROVALS,

      merchantProducts: SEED_MERCHANT_PRODUCTS,
      merchantOrders: SEED_MERCHANT_ORDERS,
      webhooks: SEED_WEBHOOKS,
      subscriptions: SEED_SUBSCRIPTIONS,

      remittances: SEED_REMITTANCES,
      pools: SEED_POOLS,
      dexOrders: SEED_DEX_ORDERS,
      markets: SEED_MARKETS,

      synthCashTusd: 10000,
      synthHoldings: SEED_SYNTH_HOLDINGS,
      supplyInvoices: SEED_SUPPLY_CHAIN_INVOICES,
      creditConsents: [
        { lenderName: 'KreditLend Test Protocol', purpose: 'On-chain invoice financing eligibility', allowed: true },
        { lenderName: 'MicroCredit India Guild (Sim)', purpose: 'Freelancer working-capital score check', allowed: false },
      ],
      circles: SEED_SAVINGS_CIRCLES,

      quests: SEED_QUESTS,
      claimedTrackBadges: [],
      seasonPoints: 650,
      referralCount: 2,
      stakedOco: 600,
      proposals: SEED_PROPOSALS,

      regionFlags: DEFAULT_REGION_RULES,
      sanctionsBlockedList: ['0x000000000000000000000000000000000000dead', 'sanctioned.demo'],
      toasts: [],

      setDarkMode: (darkMode) => set({ darkMode }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      navigate: (activeRoute, selectedExplorerTxHash = null) => {
        set({ activeRoute, selectedExplorerTxHash });
        try {
          const targetPath = activeRoute === 'admin' ? '/admin' : '/';
          if (window.location.pathname !== targetPath) {
            window.history.pushState({}, '', targetPath);
          }
        } catch {
          // ignore history errors
        }
      },
      setRegion: (region) =>
        set((s) => ({ identity: { ...s.identity, region: normalizeRegionCode(region) } })),
      setDailyLimitInr: (dailySpendingLimitInr) => set({ dailySpendingLimitInr }),
      setIncidentBanner: (incidentBanner) => set({ incidentBanner }),
      toggleRealTestnetFlag: () =>
        set((s) => ({ connectRealTestnetFlag: !s.connectRealTestnetFlag })),
      updateRegionFlag: (region, key, val) =>
        set((s) => ({
          regionFlags: {
            ...s.regionFlags,
            [region]: { ...s.regionFlags[region], [key]: val },
          },
        })),
      addToast: (message, tone = 'info') => {
        const id = `TST-${Date.now()}-${Math.random()}`;
        set((s) => ({ toasts: [...s.toasts, { id, message, tone }].slice(-4) }));
        setTimeout(() => get().dismissToast(id), 3600);
      },
      dismissToast: (id) =>
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      completeOnboarding: async ({ contact, username, region, humanScore }) => {
        const created = await chainCreateAccount({ contact, username });
        const receipt = await buildSimulatedTx({
          type: 'Transfer',
          title: `Created Smart Account @${username}`,
          plainReceipt: `ERC-4337 smart account deployed on simulated Base Sepolia with Sponsored gas.`,
          from: 'AccountFactory',
          to: username,
          asset: 'OCO',
          amount: 100,
          nextBlock: created.blockNumber,
          contractAddress: '0x4337000000000000000000000000000000000101',
        });
        set((s) => ({
          ...appendTx(s, receipt.tx, receipt.blockNumber),
          identity: {
            ...s.identity,
            onboarded: true,
            contact,
            username,
            region: normalizeRegionCode(region),
            language: 'en',
            humanScore,
            smartAccountAddress: created.smartAccountAddress,
            testConsentAccepted: true,
          },
          activeRoute: 'home',
        }));
        get().addToast(`Smart account @${username} ready (Testnet)`, 'success');
      },

      claimDailyFaucet: async () => {
        const s = get();
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainClaimFaucet({ to: s.identity.username, nextBlock });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          lastFaucetClaimMs: Date.now(),
          balances: {
            tUSD: cur.balances.tUSD + 500,
            tINR: cur.balances.tINR + 25000,
            tAED: cur.balances.tAED + 1000,
            tETH: Number((cur.balances.tETH + 0.25).toFixed(4)),
            tBTC: Number((cur.balances.tBTC + 0.01).toFixed(4)),
            OCO: cur.balances.OCO + 500,
          },
        }));
        get().completeQuest('Q-1');
        get().addToast('Daily testnet faucet funds credited (zero real value)', 'success');
      },

      sendTransfer: async ({ to, asset, amount, memo }) => {
        const s = get();
        if (s.sanctionsBlockedList.includes(to.toLowerCase())) {
          get().addToast('Blocked by compliance screening list (demo guardrail)', 'error');
          return false;
        }
        const inrVal = toInr(asset, amount);
        if (amount <= 0 || amount > s.balances[asset]) {
          get().addToast(`Insufficient ${asset} test balance`, 'error');
          return false;
        }
        if (s.dailySpentInr + inrVal > s.dailySpendingLimitInr) {
          get().addToast('Blocked by your Daily Spending Limit safety guard', 'warning');
          return false;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainTransfer({
          from: s.identity.username,
          to,
          asset,
          amount,
          nextBlock,
          memo,
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [asset]: Number((cur.balances[asset] - amount).toFixed(4)) },
          dailySpentInr: cur.dailySpentInr + inrVal,
        }));
        get().completeQuest('Q-2');
        get().addToast(`Sent ${amount} ${asset} to ${to}`, 'success');
        return true;
      },

      createPaymentLink: (title, amount, asset) => {
        const s = get();
        set({
          paymentLinks: [
            {
              id: `PL-${Math.floor(203 + Math.random() * 700)}`,
              title,
              amount,
              asset,
              recipientHandle: s.identity.username,
              status: 'Active',
              createdAt: new Date().toISOString().slice(0, 10),
            },
            ...s.paymentLinks,
          ],
        });
        get().addToast(`Payment link "${title}" created`, 'success');
      },

      payPaymentLink: async (id) => {
        const link = get().paymentLinks.find((l) => l.id === id);
        if (!link) return;
        const ok = await get().sendTransfer({
          to: link.recipientHandle,
          asset: link.asset,
          amount: link.amount,
          memo: `Paid Payment Link: ${link.title}`,
        });
        if (ok) {
          set((s) => ({
            paymentLinks: s.paymentLinks.map((l) =>
              l.id === id ? { ...l, status: 'Paid' } : l
            ),
          }));
        }
      },

      addScheduledPayment: (toHandle, amount, asset, cadence) => {
        set((s) => ({
          scheduledPayments: [
            {
              id: `SCH-${Date.now().toString().slice(-3)}`,
              toHandle,
              amount,
              asset,
              cadence,
              nextRun: '2026-12-22',
              active: true,
            },
            ...s.scheduledPayments,
          ],
        }));
        get().addToast(`Scheduled ${cadence} payment to ${toHandle}`, 'success');
      },

      depositVault: async (vaultId, amount) => {
        const s = get();
        const vault = s.vaults.find((v) => v.id === vaultId);
        if (!vault || amount <= 0 || amount > s.balances[vault.asset]) {
          get().addToast('Invalid vault deposit amount', 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Vault Deposit',
          title: `Deposited into ${vault.name}`,
          plainReceipt: `Moved ${amount} ${vault.asset} into ERC-4626 Savings Vault (Sim).`,
          from: s.identity.username,
          to: vault.name,
          asset: vault.asset,
          amount,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000303',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [vault.asset]: cur.balances[vault.asset] - amount },
          vaults: cur.vaults.map((v) =>
            v.id === vaultId ? { ...v, balance: v.balance + amount } : v
          ),
        }));
        get().addToast(`Added ${amount} ${vault.asset} to ${vault.name}`, 'success');
      },

      approveSubAccountRequest: (subId) => {
        set((s) => ({
          subAccounts: s.subAccounts.map((sa) =>
            sa.id === subId && sa.pendingApprovalAmount
              ? {
                  ...sa,
                  balance: sa.balance + sa.pendingApprovalAmount,
                  pendingApprovalAmount: undefined,
                  pendingReason: undefined,
                }
              : sa
          ),
        }));
        get().addToast('Sub-account request approved', 'success');
      },

      addGuardian: (name, handle) => {
        set((s) => ({
          guardians: [...s.guardians, { id: `G-${Date.now()}`, name, handle, verified: true }],
        }));
        get().addToast(`Recovery guardian ${handle} added`, 'success');
      },

      toggleAllowlist: (handle) => {
        set((s) => ({
          allowlistHandles: s.allowlistHandles.includes(handle)
            ? s.allowlistHandles.filter((h) => h !== handle)
            : [...s.allowlistHandles, handle],
        }));
      },

      createJob: (title, freelancerHandle, budget, asset) => {
        const s = get();
        const half = Number((budget / 2).toFixed(2));
        set({
          jobs: [
            {
              id: `JOB-${Math.floor(305 + Math.random() * 500)}`,
              title,
              clientHandle: s.identity.username,
              freelancerHandle,
              asset,
              budget,
              proposalNote: 'Scope agreed via OnChainOne Freelancer Workspace',
              milestones: [
                { id: 'M-1', title: 'Milestone 1 · Initial Deliverable', amount: half, status: 'Pending Fund' },
                { id: 'M-2', title: 'Milestone 2 · Final Handover', amount: budget - half, status: 'Pending Fund' },
              ],
            },
            ...s.jobs,
          ],
        });
        get().addToast(`Created freelancer job "${title}"`, 'success');
      },

      fundMilestone: async (jobId, milestoneId) => {
        const s = get();
        const job = s.jobs.find((j) => j.id === jobId);
        const ms = job?.milestones.find((m) => m.id === milestoneId);
        if (!job || !ms || ms.amount > s.balances[job.asset]) {
          get().addToast('Insufficient balance to fund milestone', 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainCreateEscrow({
          from: s.identity.username,
          title: `${job.title} (${ms.title})`,
          asset: job.asset,
          amount: ms.amount,
          nextBlock,
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [job.asset]: cur.balances[job.asset] - ms.amount },
          jobs: cur.jobs.map((j) =>
            j.id === jobId
              ? {
                  ...j,
                  milestones: j.milestones.map((m) =>
                    m.id === milestoneId ? { ...m, status: 'Funded' } : m
                  ),
                }
              : j
          ),
        }));
        get().addToast('Milestone funded in escrow', 'success');
      },

      deliverMilestone: (jobId, milestoneId, note) => {
        set((s) => ({
          jobs: s.jobs.map((j) =>
            j.id === jobId
              ? {
                  ...j,
                  milestones: j.milestones.map((m) =>
                    m.id === milestoneId
                      ? { ...m, status: 'Delivered', deliverableNote: note || 'Deliverable attached' }
                      : m
                  ),
                }
              : j
          ),
        }));
        get().addToast('Milestone deliverable submitted', 'info');
      },

      releaseMilestoneAction: async (jobId, milestoneId, pct = 100) => {
        const s = get();
        const job = s.jobs.find((j) => j.id === jobId);
        const ms = job?.milestones.find((m) => m.id === milestoneId);
        if (!job || !ms) return;
        const payout = Number(((ms.amount * pct) / 100).toFixed(2));
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainReleaseMilestone({
          recipient: job.freelancerHandle,
          title: `${job.title} (${pct}% release)`,
          asset: job.asset,
          amount: payout,
          nextBlock,
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances:
            job.freelancerHandle === cur.identity.username
              ? { ...cur.balances, [job.asset]: cur.balances[job.asset] + payout }
              : cur.balances,
          jobs: cur.jobs.map((j) =>
            j.id === jobId
              ? {
                  ...j,
                  milestones: j.milestones.map((m) =>
                    m.id === milestoneId ? { ...m, status: 'Released' } : m
                  ),
                }
              : j
          ),
        }));
        get().addToast(`Released ${payout} ${job.asset} (${pct}%)`, 'success');
      },

      openJobDispute: async (jobId, reason) => {
        const s = get();
        const job = s.jobs.find((j) => j.id === jobId);
        if (!job) return;
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainOpenDispute({
          initiator: s.identity.username,
          jobTitle: job.title,
          nextBlock,
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          jobs: cur.jobs.map((j) =>
            j.id === jobId
              ? {
                  ...j,
                  dispute: {
                    reason,
                    votesForClient: 1,
                    votesForFreelancer: 1,
                    resolved: false,
                  },
                }
              : j
          ),
        }));
        get().addToast('Dispute routed to OCO staked arbitrator panel', 'warning');
      },

      stakeArbitratorOco: async (amount) => {
        const s = get();
        if (amount <= 0 || amount > s.balances.OCO) {
          get().addToast('Insufficient OCO test tokens', 'error');
          return;
        }
        set((cur) => ({
          balances: { ...cur.balances, OCO: cur.balances.OCO - amount },
          arbitratorStakedOco: cur.arbitratorStakedOco + amount,
        }));
        get().addToast(`Staked ${amount} OCO as arbitrator`, 'success');
      },

      voteOnDispute: (jobId, side) => {
        set((s) => ({
          jobs: s.jobs.map((j) => {
            if (j.id !== jobId || !j.dispute) return j;
            const vc = j.dispute.votesForClient + (side === 'Client' ? 1 : 0);
            const vf = j.dispute.votesForFreelancer + (side === 'Freelancer' ? 1 : 0);
            const resolved = vc + vf >= 3;
            return {
              ...j,
              dispute: {
                ...j.dispute,
                votesForClient: vc,
                votesForFreelancer: vf,
                resolved,
                ruling: resolved
                  ? vf >= vc
                    ? 'Panel ruled 60/40 release favoring Freelancer (Appealable 48h)'
                    : 'Panel ruled refund favoring Client (Appealable 48h)'
                  : undefined,
              },
            };
          }),
        }));
        get().addToast(`Arbitrator vote recorded for ${side}`, 'info');
      },

      rateFreelancer: (jobId, stars) => {
        set((s) => ({
          jobs: s.jobs.map((j) => (j.id === jobId ? { ...j, ratingGiven: stars } : j)),
          identity: {
            ...s.identity,
            badges: s.identity.badges.includes('Verified Escrow Rater')
              ? s.identity.badges
              : [...s.identity.badges, 'Verified Escrow Rater'],
          },
        }));
        get().addToast(`Published ${stars}-star verifiable attestation`, 'success');
      },

      addTeamMember: (name, handle, role, splitPct, monthlySalary, asset) => {
        set((s) => ({
          teamMembers: [
            ...s.teamMembers,
            { id: `TM-${Date.now()}`, name, handle, role, splitPct, monthlySalary, asset },
          ],
        }));
        get().addToast(`Added ${name} to team roster`, 'success');
      },

      runPayrollBatch: async () => {
        const s = get();
        const tusdMembers = s.teamMembers.filter((m) => m.asset === 'tUSD');
        const totalTusd = tusdMembers.reduce((sum, m) => sum + m.monthlySalary, 0);
        if (totalTusd > s.balances.tUSD) {
          get().addToast('Insufficient tUSD balance for one-click payroll batch', 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Payroll',
          title: `Multi-Recipient Payroll (${tusdMembers.length} members)`,
          plainReceipt: `Distributed ${totalTusd} tUSD across ${tusdMembers.length} team handles in one batch.`,
          from: s.identity.username,
          to: 'Team Roster',
          asset: 'tUSD',
          amount: totalTusd,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000505',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, tUSD: cur.balances.tUSD - totalTusd },
        }));
        get().addToast(`Batch payroll settled for ${tusdMembers.length} members`, 'success');
      },

      approvePayrollItem: async (approvalId) => {
        const s = get();
        const item = s.payrollApprovals.find((a) => a.id === approvalId);
        if (!item || item.executed) return;
        const nextApprovals = item.approvals + 1;
        if (nextApprovals >= item.requiredApprovals) {
          const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
          const receipt = await buildSimulatedTx({
            type: 'Payroll',
            title: `Multi-Sig Payroll Executed: ${item.title}`,
            plainReceipt: `Quorum reached (${nextApprovals}/${item.requiredApprovals}); settled ${item.totalAmount} ${item.asset}.`,
            from: 'Treasury Multi-Sig',
            to: 'Contributors',
            asset: item.asset,
            amount: item.totalAmount,
            nextBlock,
            contractAddress: '0x4337000000000000000000000000000000000505',
          });
          set((cur) => ({
            ...appendTx(cur, receipt.tx, receipt.blockNumber),
            payrollApprovals: cur.payrollApprovals.map((a) =>
              a.id === approvalId ? { ...a, approvals: nextApprovals, executed: true } : a
            ),
          }));
          get().addToast('Multi-sig payroll quorum executed', 'success');
        } else {
          set((cur) => ({
            payrollApprovals: cur.payrollApprovals.map((a) =>
              a.id === approvalId ? { ...a, approvals: nextApprovals } : a
            ),
          }));
        }
      },

      startStream: async (recipientHandle, recipientName, asset, totalAmount) => {
        const s = get();
        if (totalAmount <= 0 || totalAmount > s.balances[asset]) {
          get().addToast('Insufficient balance to start stream', 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainStream({
          from: s.identity.username,
          to: recipientHandle,
          asset,
          amount: totalAmount,
          nextBlock,
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [asset]: cur.balances[asset] - totalAmount },
          streams: [
            {
              id: `STR-${Date.now().toString().slice(-3)}`,
              recipientHandle,
              recipientName,
              asset,
              totalAmount,
              perSecondRate: Number((totalAmount / (30 * 24 * 3600)).toFixed(6)),
              startedAtMs: Date.now(),
              claimedAmount: 0,
              active: true,
            },
            ...cur.streams,
          ],
        }));
        get().addToast(`Started live per-second stream to ${recipientHandle}`, 'success');
      },

      claimStream: async (streamId) => {
        const s = get();
        const st = s.streams.find((x) => x.id === streamId);
        if (!st) return;
        const elapsed = Math.max(1, (Date.now() - st.startedAtMs) / 1000);
        const accrued = Math.min(st.totalAmount, elapsed * st.perSecondRate);
        const claimable = Math.max(0.01, Number((accrued - st.claimedAmount).toFixed(4)));
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainStream({
          from: 'PaymentRouter Stream',
          to: st.recipientHandle,
          asset: st.asset,
          amount: claimable,
          nextBlock,
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          streams: cur.streams.map((x) =>
            x.id === streamId
              ? { ...x, claimedAmount: Number((x.claimedAmount + claimable).toFixed(4)) }
              : x
          ),
        }));
        get().addToast(`Claimed ${claimable} ${st.asset} from stream`, 'success');
      },

      addMerchantProduct: (name, description, price, asset) => {
        set((s) => ({
          merchantProducts: [
            ...s.merchantProducts,
            { id: `PRD-${Date.now()}`, name, description, price, asset, category: 'Custom Link' },
          ],
        }));
        get().addToast(`Added product "${name}"`, 'success');
      },

      buyMerchantProduct: async (productId) => {
        const s = get();
        const prod = s.merchantProducts.find((p) => p.id === productId);
        if (!prod || prod.price > s.balances[prod.asset]) {
          get().addToast('Insufficient test balance for checkout', 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Merchant Checkout',
          title: `Paid Demo Chai Shop · ${prod.name}`,
          plainReceipt: `Completed checkout for ${prod.name} (${prod.price} ${prod.asset}).`,
          from: s.identity.username,
          to: 'chaishop.demo',
          asset: prod.asset,
          amount: prod.price,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000505',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [prod.asset]: cur.balances[prod.asset] - prod.price },
          merchantOrders: [
            {
              id: `ORD-${Date.now().toString().slice(-3)}`,
              productName: prod.name,
              buyerHandle: cur.identity.username,
              amount: prod.price,
              asset: prod.asset,
              status: 'Settled',
              txHash: receipt.tx.txHash,
              timestamp: receipt.tx.timestamp,
            },
            ...cur.merchantOrders,
          ],
          webhooks: [
            {
              id: `WH-${Date.now().toString().slice(-3)}`,
              event: 'checkout.completed',
              endpoint: 'https://demo-chai.local/webhooks/onchainone',
              statusCode: 200,
              timestamp: new Date().toISOString().slice(11, 19) + ' UTC',
            },
            ...cur.webhooks,
          ],
        }));
        get().completeQuest('Q-3');
        get().addToast(`Paid ${prod.price} ${prod.asset} at Demo Chai Shop!`, 'success');
      },

      refundMerchantOrder: async (orderId) => {
        const s = get();
        const ord = s.merchantOrders.find((o) => o.id === orderId);
        if (!ord || ord.status === 'Refunded') return;
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Escrow Release',
          title: `Merchant Escrow Refund: ${ord.productName}`,
          plainReceipt: `Refunded ${ord.amount} ${ord.asset} back to ${ord.buyerHandle}.`,
          from: 'chaishop.demo',
          to: ord.buyerHandle,
          asset: ord.asset,
          amount: ord.amount,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000404',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [ord.asset]: cur.balances[ord.asset] + ord.amount },
          merchantOrders: cur.merchantOrders.map((o) =>
            o.id === orderId ? { ...o, status: 'Refunded' } : o
          ),
          webhooks: [
            {
              id: `WH-${Date.now().toString().slice(-3)}`,
              event: 'escrow.refunded',
              endpoint: 'https://demo-chai.local/webhooks/onchainone',
              statusCode: 200,
              timestamp: new Date().toISOString().slice(11, 19) + ' UTC',
            },
            ...cur.webhooks,
          ],
        }));
        get().addToast(`Refunded ${ord.amount} ${ord.asset} via escrow`, 'info');
      },

      advanceSubscriptionDunning: (subId) => {
        set((s) => ({
          subscriptions: s.subscriptions.map((sub) =>
            sub.id === subId
              ? {
                  ...sub,
                  status:
                    sub.status === 'Active'
                      ? 'Past Due'
                      : sub.status === 'Past Due'
                      ? 'Dunning'
                      : 'Active',
                }
              : sub
          ),
        }));
      },

      executeRemittance: async (corridorId, sendAmount, recipientHandle) => {
        const s = get();
        const cor = REMITTANCE_CORRIDORS.find((c) => c.id === corridorId) ?? REMITTANCE_CORRIDORS[0];
        if (sendAmount <= 0 || sendAmount > s.balances[cor.sendAsset]) {
          get().addToast(`Insufficient ${cor.sendAsset} balance`, 'error');
          return;
        }
        const receiveInr = Math.round(sendAmount * cor.rateToInr * (1 - cor.simFeePct / 100));
        const feeSavedInr = Math.round(sendAmount * cor.rateToInr * ((cor.wireFeePct - cor.simFeePct) / 100));
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Remittance',
          title: `Remittance ${cor.label} (${sendAmount} ${cor.sendAsset} → ${receiveInr} tINR)`,
          plainReceipt: `Sent ${sendAmount} ${cor.sendAsset} across ${cor.label}; recipient received ${receiveInr} tINR (simulated off-ramp).`,
          from: s.identity.username,
          to: recipientHandle,
          asset: cor.sendAsset,
          amount: sendAmount,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000606',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: {
            ...cur.balances,
            [cor.sendAsset]: Number((cur.balances[cor.sendAsset] - sendAmount).toFixed(4)),
            tINR:
              recipientHandle === cur.identity.username
                ? cur.balances.tINR + receiveInr
                : cur.balances.tINR,
          },
          remittances: [
            {
              id: `RMT-${Date.now().toString().slice(-3)}`,
              corridor: cor.label,
              senderCountry: cor.region,
              recipientHandle,
              sendAmount,
              sendAsset: cor.sendAsset,
              receiveInr,
              feeSavedInr,
              stage: 'Delivered',
              txHash: receipt.tx.txHash,
              createdAt: receipt.tx.timestamp,
            },
            ...cur.remittances,
          ],
        }));
        get().completeQuest('Q-4');
        get().addToast(`Remittance delivered (${receiveInr.toLocaleString('en-IN')} tINR)`, 'success');
      },

      executeDexSwap: async (fromAsset, toAsset, amountIn, amountOut, routeLabel) => {
        const s = get();
        if (amountIn <= 0 || amountIn > s.balances[fromAsset]) {
          get().addToast(`Insufficient ${fromAsset} for swap`, 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainSwap({
          from: s.identity.username,
          fromAsset,
          toAsset,
          amountIn,
          amountOut,
          routeSummary: routeLabel,
          nextBlock,
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: {
            ...cur.balances,
            [fromAsset]: Number((cur.balances[fromAsset] - amountIn).toFixed(4)),
            [toAsset]: Number((cur.balances[toAsset] + amountOut).toFixed(4)),
          },
        }));
        get().completeQuest('Q-5');
        get().addToast(`Swapped ${amountIn} ${fromAsset} → ${amountOut.toFixed(4)} ${toAsset}`, 'success');
      },

      addDexLiquidity: async (poolId, amountA) => {
        const s = get();
        const pool = s.pools.find((p) => p.id === poolId);
        if (!pool || amountA <= 0 || amountA > s.balances[pool.tokenA]) {
          get().addToast('Insufficient balance for LP deposit', 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainAddLiquidity({
          from: s.identity.username,
          tokenA: pool.tokenA,
          tokenB: pool.tokenB,
          amountA,
          nextBlock,
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [pool.tokenA]: cur.balances[pool.tokenA] - amountA },
          pools: cur.pools.map((p) =>
            p.id === poolId
              ? { ...p, reserveA: p.reserveA + amountA, myLpShares: Number((p.myLpShares + amountA * 0.25).toFixed(2)) }
              : p
          ),
        }));
        get().addToast(`Added liquidity to ${pool.tokenA}/${pool.tokenB}`, 'success');
      },

      removeDexLiquidity: async (poolId) => {
        const s = get();
        const pool = s.pools.find((p) => p.id === poolId);
        if (!pool || pool.myLpShares <= 0) return;
        const returnA = Number((pool.myLpShares * 4).toFixed(2));
        set((cur) => ({
          balances: { ...cur.balances, [pool.tokenA]: cur.balances[pool.tokenA] + returnA },
          pools: cur.pools.map((p) => (p.id === poolId ? { ...p, myLpShares: 0 } : p)),
        }));
        get().addToast(`Removed LP shares (${returnA} ${pool.tokenA} returned)`, 'info');
      },

      placeDexOrder: (kind, fromAsset, toAsset, amountIn, targetPrice) => {
        set((s) => ({
          dexOrders: [
            { id: `ORD-${Date.now().toString().slice(-3)}`, kind, fromAsset, toAsset, amountIn, targetPrice, status: 'Open' },
            ...s.dexOrders,
          ],
        }));
        get().addToast(`${kind} order placed (${amountIn} ${fromAsset} → ${toAsset})`, 'success');
      },

      submitMarketListing: (symbol, name, about) => {
        set((s) => ({
          markets: [
            {
              symbol: symbol.toUpperCase(),
              name,
              priceUsd: 1.0,
              change24hPct: 0,
              volume24hUsd: 12000,
              marketCapUsd: 120000,
              verified: false,
              isNew: true,
              sparkline: [1, 1, 1.01, 1, 1, 1.02, 1],
              about,
            },
            ...s.markets,
          ],
        }));
        get().addToast(`Submitted ${symbol.toUpperCase()} for project registry review`, 'success');
      },

      tradeSynthetic: (symbol, side, units, priceUsd) => {
        const s = get();
        const total = units * priceUsd;
        if (side === 'Buy') {
          if (total > s.synthCashTusd) {
            get().addToast('Insufficient simulated paper cash', 'error');
            return;
          }
          const existing = s.synthHoldings.find((h) => h.symbol === symbol);
          set({
            synthCashTusd: Number((s.synthCashTusd - total).toFixed(2)),
            synthHoldings: existing
              ? s.synthHoldings.map((h) =>
                  h.symbol === symbol
                    ? { ...h, units: Number((h.units + units).toFixed(3)), avgPriceUsd: priceUsd }
                    : h
                )
              : [...s.synthHoldings, { symbol, units, avgPriceUsd: priceUsd }],
          });
          get().addToast(`Paper-bought ${units} ${symbol} (No real value)`, 'success');
        } else {
          const existing = s.synthHoldings.find((h) => h.symbol === symbol);
          if (!existing || existing.units < units) {
            get().addToast('Insufficient synthetic units to sell', 'error');
            return;
          }
          set({
            synthCashTusd: Number((s.synthCashTusd + total).toFixed(2)),
            synthHoldings: s.synthHoldings
              .map((h) => (h.symbol === symbol ? { ...h, units: Number((h.units - units).toFixed(3)) } : h))
              .filter((h) => h.units > 0),
          });
          get().addToast(`Paper-sold ${units} ${symbol}`, 'info');
        }
      },

      createSupplyInvoice: async (buyerHandle, faceValueTusd, discountPriceTusd, dueDate) => {
        const s = get();
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Supply Chain',
          title: `Minted Supply Chain Invoice (${faceValueTusd} tUSD)`,
          plainReceipt: `Exporter ${s.identity.username} tokenized invoice due ${dueDate} for ${buyerHandle}.`,
          from: s.identity.username,
          to: buyerHandle,
          asset: 'tUSD',
          amount: faceValueTusd,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000404',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          supplyInvoices: [
            {
              id: `SCF-${Date.now().toString().slice(-3)}`,
              exporterHandle: cur.identity.username,
              buyerHandle,
              financierHandle: 'pool.liquidity',
              faceValueTusd,
              discountPriceTusd,
              dueDate,
              status: 'Created',
              txHash: receipt.tx.txHash,
            },
            ...cur.supplyInvoices,
          ],
        }));
        get().addToast('On-chain invoice created', 'success');
      },

      fundSupplyInvoice: async (invoiceId) => {
        const s = get();
        const inv = s.supplyInvoices.find((i) => i.id === invoiceId);
        if (!inv || inv.status !== 'Created') return;
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Supply Chain',
          title: `Financier Funded Invoice ${inv.id} at Discount`,
          plainReceipt: `Paid ${inv.discountPriceTusd} tUSD upfront to exporter ${inv.exporterHandle}.`,
          from: inv.financierHandle,
          to: inv.exporterHandle,
          asset: 'tUSD',
          amount: inv.discountPriceTusd,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000404',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          supplyInvoices: cur.supplyInvoices.map((i) =>
            i.id === invoiceId ? { ...i, status: 'Funded by Financier' } : i
          ),
        }));
        get().addToast(`Financier funded ${inv.id}`, 'success');
      },

      settleSupplyInvoice: async (invoiceId) => {
        const s = get();
        const inv = s.supplyInvoices.find((i) => i.id === invoiceId);
        if (!inv || inv.status !== 'Funded by Financier') return;
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Supply Chain',
          title: `Buyer Settled Invoice ${inv.id}`,
          plainReceipt: `Buyer ${inv.buyerHandle} repaid ${inv.faceValueTusd} tUSD to financier automatically.`,
          from: inv.buyerHandle,
          to: inv.financierHandle,
          asset: 'tUSD',
          amount: inv.faceValueTusd,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000404',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          supplyInvoices: cur.supplyInvoices.map((i) =>
            i.id === invoiceId ? { ...i, status: 'Settled by Buyer' } : i
          ),
        }));
        get().addToast(`Invoice ${inv.id} auto-settled`, 'success');
      },

      toggleCreditConsent: (lenderName) => {
        set((s) => ({
          creditConsents: s.creditConsents.map((c) =>
            c.lenderName === lenderName ? { ...c, allowed: !c.allowed } : c
          ),
        }));
        get().addToast(`Updated verifiable credential consent for ${lenderName}`, 'info');
      },

      createCircle: (name, contributionAmount, asset) => {
        const s = get();
        set({
          circles: [
            {
              id: `CIR-${Date.now().toString().slice(-3)}`,
              name,
              contributionAmount,
              asset,
              members: [s.identity.username],
              currentRound: 1,
              totalRounds: 4,
              potAmount: contributionAmount * 4,
              joined: true,
              myPaidThisRound: false,
            },
            ...s.circles,
          ],
        });
        get().addToast(`Created savings circle "${name}" (Sim)`, 'success');
      },

      joinCircle: (circleId) => {
        set((s) => ({
          circles: s.circles.map((c) =>
            c.id === circleId
              ? { ...c, joined: true, members: [...c.members, s.identity.username] }
              : c
          ),
        }));
        get().addToast('Joined savings circle (Simulated)', 'success');
      },

      contributeToCircle: async (circleId) => {
        const s = get();
        const c = s.circles.find((x) => x.id === circleId);
        if (!c || c.contributionAmount > s.balances[c.asset]) {
          get().addToast('Insufficient balance for circle contribution', 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Circle Contribution',
          title: `Contributed to ${c.name} (Round ${c.currentRound})`,
          plainReceipt: `Added ${c.contributionAmount} ${c.asset} to rotating circle pot (Simulated).`,
          from: s.identity.username,
          to: c.name,
          asset: c.asset,
          amount: c.contributionAmount,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000303',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [c.asset]: cur.balances[c.asset] - c.contributionAmount },
          circles: cur.circles.map((x) =>
            x.id === circleId ? { ...x, myPaidThisRound: true } : x
          ),
        }));
        get().addToast(`Contributed ${c.contributionAmount} ${c.asset} to circle`, 'success');
      },

      completeQuest: (questId) => {
        const q = get().quests.find((x) => x.id === questId);
        if (!q || q.completed) return;
        set((s) => ({
          quests: s.quests.map((x) => (x.id === questId ? { ...x, completed: true } : x)),
          seasonPoints: s.seasonPoints + q.points,
        }));
      },

      claimCampaignBadge: (trackId, badgeName, bonusPts) => {
        const s = get();
        if (s.claimedTrackBadges.includes(trackId)) return;
        set((cur) => ({
          claimedTrackBadges: [...cur.claimedTrackBadges, trackId],
          seasonPoints: cur.seasonPoints + bonusPts,
          identity: {
            ...cur.identity,
            badges: cur.identity.badges.includes(badgeName)
              ? cur.identity.badges
              : [...cur.identity.badges, badgeName],
          },
        }));
        get().addToast(`Claimed "${badgeName}" (+${bonusPts} Season Points)`, 'success');
      },

      simulateReferralCompletion: () => {
        set((s) => ({
          referralCount: s.referralCount + 1,
          seasonPoints: s.seasonPoints + 150,
        }));
        get().addToast('Referred user completed verified quest (+150 Season Points)', 'success');
      },

      stakeOcoTokens: async (amount) => {
        const s = get();
        if (amount <= 0 || amount > s.balances.OCO) {
          get().addToast('Insufficient OCO test tokens', 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'OCO Stake',
          title: `Staked ${amount} OCO (Test-Only)`,
          plainReceipt: `Staked ${amount} OCO for testnet fee-discount tier & governance voting.`,
          from: s.identity.username,
          to: 'OCO Staking Contract',
          asset: 'OCO',
          amount,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000303',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, OCO: cur.balances.OCO - amount },
          stakedOco: cur.stakedOco + amount,
        }));
        get().addToast(`Staked ${amount} OCO`, 'success');
      },

      voteOnProposal: async (proposalId, choice) => {
        const s = get();
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Governance Vote',
          title: `Voted "${choice}" on ${proposalId}`,
          plainReceipt: `Recorded ${s.stakedOco} OCO voting weight on testnet governance proposal ${proposalId}.`,
          from: s.identity.username,
          to: 'Governance Contract',
          asset: 'OCO',
          amount: 0,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000202',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          proposals: cur.proposals.map((p) =>
            p.id === proposalId
              ? {
                  ...p,
                  votesFor: p.votesFor + (choice === 'For' ? cur.stakedOco : 0),
                  votesAgainst: p.votesAgainst + (choice === 'Against' ? cur.stakedOco : 0),
                  userVoted: choice,
                }
              : p
          ),
        }));
        get().addToast(`Vote "${choice}" recorded on ${proposalId}`, 'success');
      },

      resetDemoData: () => {
        set({
          identity: SEED_IDENTITY,
          balances: SEED_BALANCES,
          dailySpendingLimitInr: 150000,
          dailySpentInr: 180,
          blocks: SEED_BLOCKS,
          transactions: SEED_TRANSACTIONS,
          paymentLinks: SEED_PAYMENT_LINKS,
          scheduledPayments: SEED_SCHEDULED_PAYMENTS,
          vaults: SEED_VAULTS,
          subAccounts: SEED_SUBACCOUNTS,
          guardians: SEED_GUARDIANS,
          jobs: SEED_JOBS,
          teamMembers: SEED_TEAM_MEMBERS,
          streams: SEED_STREAMS,
          payrollApprovals: SEED_PAYROLL_APPROVALS,
          merchantProducts: SEED_MERCHANT_PRODUCTS,
          merchantOrders: SEED_MERCHANT_ORDERS,
          webhooks: SEED_WEBHOOKS,
          subscriptions: SEED_SUBSCRIPTIONS,
          remittances: SEED_REMITTANCES,
          pools: SEED_POOLS,
          dexOrders: SEED_DEX_ORDERS,
          markets: SEED_MARKETS,
          synthCashTusd: 10000,
          synthHoldings: SEED_SYNTH_HOLDINGS,
          supplyInvoices: SEED_SUPPLY_CHAIN_INVOICES,
          circles: SEED_SAVINGS_CIRCLES,
          quests: SEED_QUESTS,
          claimedTrackBadges: [],
          seasonPoints: 650,
          referralCount: 2,
          stakedOco: 600,
          proposals: SEED_PROPOSALS,
          regionFlags: DEFAULT_REGION_RULES,
          incidentBanner: null,
        });
        get().addToast('All testnet demo data reset to defaults', 'info');
      },
    }),
    {
      name: 'onchainone-testnet-store-v2',
      partialize: (state) => {
        const { toasts: _ignored, ...rest } = state;
        return rest;
      },
    }
  )
);
