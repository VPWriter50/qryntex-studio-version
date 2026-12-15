import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ADMIN_MODULE_REGISTRY,
  AssetSymbol,
  DEFAULT_FAUCET_AMOUNTS,
  DEFAULT_REGION_RULES,
  DisplayCurrency,
  FeatureStatus,
  normalizeRegionCode,
  REGION_LIST,
  RegionCode,
  toInr,
} from '../lib/config';
import {
  AdminAuditEntry,
  AdminConfigState,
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
  ModuleAdminConfig,
  ModuleAdminStatus,
  PaymentLink,
  PayrollApproval,
  PrivacyPreferences,
  QuestItem,
  RemittanceTransfer,
  RouteId,
  SalaryStream,
  SavingsCircle,
  SavingsVault,
  ScheduledPayment,
  SocialActionKind,
  SocialEngagementTask,
  SocialFollowTask,
  SocialPostItem,
  SubAccount,
  SupplyChainInvoice,
  SyntheticAsset,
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
  SEED_SOCIAL_ENGAGEMENTS,
  SEED_SOCIAL_FOLLOWS,
  SEED_SOCIAL_POSTS,
  SEED_STREAMS,
  SEED_SUBACCOUNTS,
  SEED_SUBSCRIPTIONS,
  SEED_SUPPLY_CHAIN_INVOICES,
  SEED_SYNTH_HOLDINGS,
  SEED_SYNTHETICS,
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
  displayCurrency: DisplayCurrency;
  privacyPrefs: PrivacyPreferences;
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
  synthAssets: SyntheticAsset[];
  synthHoldings: SyntheticHolding[];
  supplyInvoices: SupplyChainInvoice[];
  creditConsents: { lenderName: string; purpose: string; allowed: boolean }[];
  circles: SavingsCircle[];

  quests: QuestItem[];
  socialFollows: SocialFollowTask[];
  socialEngagements: SocialEngagementTask[];
  socialPosts: SocialPostItem[];
  claimedTrackBadges: string[];
  seasonPoints: number;
  referralCount: number;
  stakedOco: number;
  proposals: GovernanceProposal[];

  regionFlags: typeof DEFAULT_REGION_RULES;
  sanctionsBlockedList: string[];
  adminConfig: AdminConfigState;
  adminAuditLog: AdminAuditEntry[];
  toasts: ToastItem[];

  // UI & Settings actions
  setDarkMode: (dark: boolean) => void;
  toggleSidebar: () => void;
  setDisplayCurrency: (c: DisplayCurrency) => void;
  setPrivacyPref: <K extends keyof PrivacyPreferences>(key: K, val: PrivacyPreferences[K]) => void;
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
  createSplitBill: (title: string, totalAmount: number, asset: AssetSymbol, handles: string[]) => void;
  payPaymentLink: (id: string) => Promise<void>;
  addScheduledPayment: (toHandle: string, amount: number, asset: AssetSymbol, cadence: 'Weekly' | 'Monthly') => void;
  depositVault: (vaultId: string, amount: number) => Promise<void>;
  withdrawVault: (vaultId: string, amount: number) => Promise<void>;
  createVault: (name: string, asset: AssetSymbol, goalAmount: number) => void;
  approveSubAccountRequest: (subId: string) => void;
  createSubAccount: (name: string, role: 'Family' | 'Business', asset: AssetSymbol, threshold: number) => void;
  addGuardian: (name: string, handle: string) => void;
  simulateRecoveryVote: () => void;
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
  toggleStreamActive: (streamId: string) => void;

  // Merchant
  addMerchantProduct: (name: string, description: string, price: number, asset: AssetSymbol) => void;
  buyMerchantProduct: (productId: string) => Promise<void>;
  refundMerchantOrder: (orderId: string) => Promise<void>;
  advanceSubscriptionDunning: (subId: string) => void;
  triggerTestWebhook: (event: WebhookLog['event']) => void;

  // Remittance
  executeRemittance: (corridorId: string, sendAmount: number, recipientHandle: string) => Promise<void>;

  // DEX & Markets
  executeDexSwap: (fromAsset: AssetSymbol, toAsset: AssetSymbol, amountIn: number, amountOut: number, routeLabel: string) => Promise<void>;
  addDexLiquidity: (poolId: string, amountA: number) => Promise<void>;
  removeDexLiquidity: (poolId: string) => Promise<void>;
  placeDexOrder: (kind: 'Limit' | 'DCA', fromAsset: AssetSymbol, toAsset: AssetSymbol, amountIn: number, targetPrice: number) => void;
  fillDexOrder: (orderId: string) => Promise<void>;
  cancelDexOrder: (orderId: string) => void;
  submitMarketListing: (symbol: string, name: string, about: string) => void;

  // Paper Trading, Supply Chain, Credit, Circles
  tradeSynthetic: (symbol: string, side: 'Buy' | 'Sell', units: number, priceUsd: number) => void;
  tickSyntheticMarket: () => void;
  resetPaperCash: () => void;
  createSupplyInvoice: (buyerHandle: string, faceValueTusd: number, discountPriceTusd: number, dueDate: string) => Promise<void>;
  fundSupplyInvoice: (invoiceId: string) => Promise<void>;
  settleSupplyInvoice: (invoiceId: string) => Promise<void>;
  toggleCreditConsent: (lenderName: string) => void;
  createCircle: (name: string, contribution: number, asset: AssetSymbol) => void;
  joinCircle: (circleId: string) => void;
  contributeToCircle: (circleId: string) => Promise<void>;
  advanceCircleRound: (circleId: string) => void;

  // Quests, Campaign, Social Tasks, OCO, Privacy & Reset
  completeQuest: (questId: string) => void;
  claimCampaignBadge: (trackId: string, badgeName: string, bonusPts: number) => void;
  verifySocialFollow: (followId: string, userHandle: string) => void;
  logSocialEngagement: (kind: SocialActionKind, note?: string) => void;
  engageSocialPost: (postId: string, kind: SocialActionKind, commentNote?: string) => void;
  claimSocialCommunityBadge: () => void;
  simulateReferralCompletion: () => void;
  stakeOcoTokens: (amount: number) => Promise<void>;
  voteOnProposal: (proposalId: string, choice: 'For' | 'Against') => Promise<void>;
  resetDemoData: () => void;
  eraseAllLocalData: () => void;

  // Comprehensive Admin Manual Control Actions
  adminSetGlobalFlag: (key: 'globalMaintenanceMode' | 'sponsoredGasEnabled' | 'faucetEnabled' | 'socialTasksEnabled', val: boolean) => void;
  adminSetHomepageAnnouncement: (msg: string) => void;
  adminSetModuleConfig: (moduleId: string, patch: Partial<ModuleAdminConfig>) => void;
  adminResetAllModules: () => void;
  adminSetFaucetAmount: (asset: AssetSymbol, amount: number) => void;
  adminAdjustBalance: (asset: AssetSymbol, mode: 'mint' | 'burn' | 'set', amount: number, note: string) => Promise<void>;
  adminResetDailySpent: () => void;
  adminUpdateVault: (vaultId: string, patch: { balance?: number; goalAmount?: number; simApyPct?: number }) => void;
  adminDeleteVault: (vaultId: string) => void;
  adminResolveSubAccount: (subId: string, action: 'approve' | 'reject' | 'topup', topupAmount?: number) => void;
  adminUpdateIdentity: (patch: { username?: string; contact?: string; humanScore?: number; badges?: string[] }) => void;
  adminAddSanction: (handleOrAddress: string) => void;
  adminRemoveSanction: (handleOrAddress: string) => void;
  adminToggleGuardianVerified: (guardianId: string) => void;
  adminRemoveGuardian: (guardianId: string) => void;
  adminForceMilestoneStatus: (jobId: string, milestoneId: string, status: 'Pending Fund' | 'Funded' | 'Delivered' | 'Released') => void;
  adminForceResolveDispute: (jobId: string, ruling: string) => void;
  adminForceExecutePayroll: (approvalId: string) => void;
  adminRemoveTeamMember: (memberId: string) => void;
  adminUpdateMerchantProduct: (productId: string, patch: { price?: number; name?: string }) => void;
  adminDeleteMerchantProduct: (productId: string) => void;
  adminSetOrderStatus: (orderId: string, status: 'Settled' | 'Refunded') => void;
  adminAdvanceSupplyInvoice: (invoiceId: string, status: 'Created' | 'Funded by Financier' | 'Settled by Buyer') => void;
  adminUpdatePool: (poolId: string, patch: { aprSimPct?: number; reserveA?: number; reserveB?: number }) => void;
  adminToggleMarketVerified: (symbol: string) => void;
  adminUpdateMarketListing: (symbol: string, patch: { priceUsd?: number; change24hPct?: number }) => void;
  adminDeleteMarketListing: (symbol: string) => void;
  adminAdjustSynthMarket: (symbol: string | 'ALL', mode: 'setPrice' | 'shockPct' | 'setCash', value: number) => void;
  adminSetCorridorFeeOverride: (corridorId: string, feePct: number) => void;
  adminSetRemittanceStage: (rmtId: string, stage: RemittanceTransfer['stage']) => void;
  adminToggleQuest: (questId: string) => void;
  adminSetCampaignStats: (seasonPoints: number, referralCount: number) => void;
  adminToggleSocialFollow: (followId: string) => void;
  adminSetSocialEngagementCount: (kind: SocialActionKind, count: number) => void;
  adminUpdateSocialChannelUrl: (followId: string, channelHandle: string, url: string) => void;
  adminAddSocialPost: (platform: SocialFollowTask['platform'], title: string, excerpt: string) => void;
  adminResetSocialTasks: () => void;
  adminCreateProposal: (title: string, summary: string) => void;
  adminInjectGovernanceVotes: (proposalId: string, side: 'For' | 'Against', weight: number) => void;
  adminSetStakedOco: (amount: number) => void;
  adminInjectCustomTx: (params: { title: string; type: LedgerTx['type']; asset: AssetSymbol; amount: number; from: string; to: string }) => Promise<void>;
  adminBulkSetRegionFlags: (key: 'fiatOnRamp' | 'remittanceOffRamp' | 'dexSwap' | 'savingsCircles' | 'paperTrading', val: FeatureStatus) => void;
  adminClearAuditLog: () => void;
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
      displayCurrency: 'INR',
      privacyPrefs: {
        telemetryOptIn: false,
        leaderboardOptIn: true,
        hideBalances: false,
        strictAllowlistMode: false,
      },
      activeRoute: 'home',
      selectedExplorerTxHash: null,
      incidentBanner: null,
      connectRealTestnetFlag: false,

      identity: SEED_IDENTITY,
      balances: SEED_BALANCES,
      dailySpendingLimitInr: 150000,
      dailySpentInr: 180,
      allowlistHandles: ['ananya.design', 'localstore.demo', 'dubai.sender'],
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
      synthAssets: SEED_SYNTHETICS,
      synthHoldings: SEED_SYNTH_HOLDINGS,
      supplyInvoices: SEED_SUPPLY_CHAIN_INVOICES,
      creditConsents: [
        { lenderName: 'KreditLend Test Protocol', purpose: 'On-chain invoice financing eligibility', allowed: true },
        { lenderName: 'MicroCredit India Guild (Sim)', purpose: 'Freelancer working-capital score check', allowed: false },
      ],
      circles: SEED_SAVINGS_CIRCLES,

      quests: SEED_QUESTS,
      socialFollows: SEED_SOCIAL_FOLLOWS,
      socialEngagements: SEED_SOCIAL_ENGAGEMENTS,
      socialPosts: SEED_SOCIAL_POSTS,
      claimedTrackBadges: [],
      seasonPoints: 650,
      referralCount: 2,
      stakedOco: 600,
      proposals: SEED_PROPOSALS,

      regionFlags: DEFAULT_REGION_RULES,
      sanctionsBlockedList: ['0x000000000000000000000000000000000000dead', 'sanctioned.demo'],
      adminConfig: {
        globalMaintenanceMode: false,
        sponsoredGasEnabled: true,
        faucetEnabled: true,
        socialTasksEnabled: true,
        homepageAnnouncement: 'Welcome to OnChainOne Testnet — 14 global regions open, zero real value, manual Admin Controls enabled.',
        faucetDripAmounts: { ...DEFAULT_FAUCET_AMOUNTS },
        moduleConfigs: Object.fromEntries(
          ADMIN_MODULE_REGISTRY.map((m) => [
            m.id,
            { status: m.defaultStatus, notice: '', feeBpsOverride: m.id === 'dex' ? 12 : undefined },
          ])
        ),
        corridorFeeOverrides: {},
      },
      adminAuditLog: [
        {
          id: 'AUD-001',
          timestamp: '2026-12-15 01:00:00 UTC',
          section: 'Global Governance',
          action: 'System Initialized',
          detail: 'All 14 regions unlocked and 24 module switches active in testnet mode.',
        },
      ],
      toasts: [],

      setDarkMode: (darkMode) => set({ darkMode }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setDisplayCurrency: (displayCurrency) => set({ displayCurrency }),
      setPrivacyPref: (key, val) =>
        set((s) => ({ privacyPrefs: { ...s.privacyPrefs, [key]: val } })),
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
      setRegion: (region) => {
        const norm = normalizeRegionCode(region);
        const meta = REGION_LIST.find((r) => r.code === norm);
        set((s) => ({
          identity: { ...s.identity, region: norm },
          displayCurrency: meta ? meta.defaultDisplayCurrency : s.displayCurrency,
        }));
      },

      triggerTestWebhook: (event) => {
        set((s) => ({
          webhooks: [
            {
              id: `WH-${Date.now().toString().slice(-3)}`,
              event,
              endpoint: 'https://demo-store.local/webhooks/onchainone',
              statusCode: 200,
              timestamp: new Date().toISOString().slice(11, 19) + ' UTC',
            },
            ...s.webhooks,
          ],
        }));
        get().addToast(`Fired simulated ${event} webhook (200 OK)`, 'success');
      },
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
        if (!s.adminConfig.faucetEnabled) {
          get().addToast('Testnet Faucet is currently paused by Admin Control Center', 'warning');
          return;
        }
        const drip = s.adminConfig.faucetDripAmounts;
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await chainClaimFaucet({ to: s.identity.username, nextBlock });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          lastFaucetClaimMs: Date.now(),
          balances: {
            tUSD: Number((cur.balances.tUSD + (drip.tUSD ?? 500)).toFixed(4)),
            tINR: Number((cur.balances.tINR + (drip.tINR ?? 25000)).toFixed(4)),
            tAED: Number((cur.balances.tAED + (drip.tAED ?? 1000)).toFixed(4)),
            tETH: Number((cur.balances.tETH + (drip.tETH ?? 0.25)).toFixed(4)),
            tBTC: Number((cur.balances.tBTC + (drip.tBTC ?? 0.01)).toFixed(4)),
            OCO: Number((cur.balances.OCO + (drip.OCO ?? 500)).toFixed(4)),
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
        if (s.privacyPrefs.strictAllowlistMode && !s.allowlistHandles.includes(to.toLowerCase())) {
          get().addToast(`Blocked by Strict Allowlist Mode: add @${to} to allowlist first`, 'warning');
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

      createSplitBill: (title, totalAmount, asset, handles) => {
        const clean = handles.map((h) => h.trim().replace(/^@/, '')).filter(Boolean);
        if (clean.length === 0 || totalAmount <= 0) return;
        const perPerson = Number((totalAmount / clean.length).toFixed(2));
        const s = get();
        const links: PaymentLink[] = clean.map((h, i) => ({
          id: `PL-${Date.now().toString().slice(-3)}${i}`,
          title: `${title} (${h}'s share)`,
          amount: perPerson,
          asset,
          recipientHandle: s.identity.username,
          status: 'Active',
          createdAt: new Date().toISOString().slice(0, 10),
        }));
        set({ paymentLinks: [...links, ...s.paymentLinks] });
        get().addToast(`Created ${clean.length} split-bill links (${perPerson} ${asset} each)`, 'success');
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

      withdrawVault: async (vaultId, amount) => {
        const s = get();
        const vault = s.vaults.find((v) => v.id === vaultId);
        if (!vault || amount <= 0 || amount > vault.balance) {
          get().addToast('Insufficient vault balance to withdraw', 'error');
          return;
        }
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Vault Withdraw',
          title: `Withdrew from ${vault.name}`,
          plainReceipt: `Returned ${amount} ${vault.asset} from ERC-4626 Savings Vault to wallet.`,
          from: vault.name,
          to: s.identity.username,
          asset: vault.asset,
          amount,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000303',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [vault.asset]: Number((cur.balances[vault.asset] + amount).toFixed(4)) },
          vaults: cur.vaults.map((v) =>
            v.id === vaultId ? { ...v, balance: Number((v.balance - amount).toFixed(4)) } : v
          ),
        }));
        get().addToast(`Withdrew ${amount} ${vault.asset} back to Money Account`, 'info');
      },

      createVault: (name, asset, goalAmount) => {
        if (!name.trim() || goalAmount <= 0) return;
        set((s) => ({
          vaults: [
            ...s.vaults,
            {
              id: `VLT-${Date.now().toString().slice(-3)}`,
              name: `${name.trim()} (Sim)`,
              asset,
              balance: 0,
              goalAmount,
              simApyPct: asset === 'tINR' ? 6.0 : 4.5,
              roundUpEnabled: true,
            },
          ],
        }));
        get().addToast(`Created savings goal "${name.trim()}"`, 'success');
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

      createSubAccount: (name, role, allowanceAsset, approvalThreshold) => {
        if (!name.trim()) return;
        set((s) => ({
          subAccounts: [
            ...s.subAccounts,
            {
              id: `SUB-${Date.now().toString().slice(-3)}`,
              name: name.trim(),
              role,
              allowanceAsset,
              balance: 0,
              approvalThreshold,
              pendingApprovalAmount: role === 'Family' ? 1000 : 150,
              pendingReason: 'Initial allowance funding request (Sim)',
            },
          ],
        }));
        get().addToast(`Created ${role} sub-account "${name.trim()}"`, 'success');
      },

      addGuardian: (name, handle) => {
        set((s) => ({
          guardians: [...s.guardians, { id: `G-${Date.now()}`, name, handle, verified: true }],
        }));
        get().addToast(`Recovery guardian ${handle} added`, 'success');
      },

      simulateRecoveryVote: () => {
        const s = get();
        if (s.guardians.length < 2) {
          get().addToast('Add at least 2 guardians to simulate 2-of-N key rotation', 'warning');
          return;
        }
        get().addToast(
          `2-of-${s.guardians.length} Guardian Passkey Recovery Simulation Verified (no seed exposed)`,
          'success'
        );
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

      toggleStreamActive: (streamId) => {
        set((s) => ({
          streams: s.streams.map((st) =>
            st.id === streamId ? { ...st, active: !st.active } : st
          ),
        }));
        get().addToast('Updated stream status', 'info');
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
          title: `Paid Demo Merchant Store · ${prod.name}`,
          plainReceipt: `Completed checkout for ${prod.name} (${prod.price} ${prod.asset}).`,
          from: s.identity.username,
          to: 'localstore.demo',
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
              endpoint: 'https://demo-store.local/webhooks/onchainone',
              statusCode: 200,
              timestamp: new Date().toISOString().slice(11, 19) + ' UTC',
            },
            ...cur.webhooks,
          ],
        }));
        get().completeQuest('Q-3');
        get().addToast(`Paid ${prod.price} ${prod.asset} at Demo Merchant Store!`, 'success');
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
          from: 'localstore.demo',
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
              endpoint: 'https://demo-store.local/webhooks/onchainone',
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
        const effectiveFeePct = s.adminConfig.corridorFeeOverrides[cor.id] ?? cor.simFeePct;
        const receiveInr = Math.round(sendAmount * cor.rateToInr * (1 - effectiveFeePct / 100));
        const feeSavedInr = Math.round(sendAmount * cor.rateToInr * ((cor.wireFeePct - effectiveFeePct) / 100));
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

      fillDexOrder: async (orderId) => {
        const s = get();
        const ord = s.dexOrders.find((o) => o.id === orderId && o.status === 'Open');
        if (!ord) return;
        const estOut = Number(((ord.amountIn / ord.targetPrice)).toFixed(4));
        await get().executeDexSwap(ord.fromAsset, ord.toAsset, ord.amountIn, estOut, `${ord.kind} Order Match (Sim)`);
        set((cur) => ({
          dexOrders: cur.dexOrders.map((o) =>
            o.id === orderId ? { ...o, status: 'Filled' } : o
          ),
        }));
      },

      cancelDexOrder: (orderId) => {
        set((s) => ({
          dexOrders: s.dexOrders.map((o) =>
            o.id === orderId ? { ...o, status: 'Cancelled' } : o
          ),
        }));
        get().addToast('Order cancelled', 'info');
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

      tickSyntheticMarket: () => {
        set((s) => ({
          synthAssets: s.synthAssets.map((a) => {
            const deltaPct = Number(((Math.random() - 0.46) * 4.5).toFixed(2));
            const nextPrice = Number(Math.max(5, a.priceUsd * (1 + deltaPct / 100)).toFixed(2));
            return { ...a, priceUsd: nextPrice, changePct: deltaPct };
          }),
        }));
        get().addToast('Simulated synthetic market prices updated', 'info');
      },

      resetPaperCash: () => {
        set({
          synthCashTusd: 10000,
          synthHoldings: SEED_SYNTH_HOLDINGS,
          synthAssets: SEED_SYNTHETICS,
        });
        get().addToast('Paper trading sandbox reset to 10,000 tUSD', 'info');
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

      advanceCircleRound: (circleId) => {
        const s = get();
        const c = s.circles.find((x) => x.id === circleId);
        if (!c) return;
        const winner = c.members[(c.currentRound - 1) % c.members.length] ?? s.identity.username;
        const nextRound = c.currentRound >= c.totalRounds ? 1 : c.currentRound + 1;
        set((cur) => ({
          balances:
            winner === cur.identity.username
              ? { ...cur.balances, [c.asset]: cur.balances[c.asset] + c.potAmount }
              : cur.balances,
          circles: cur.circles.map((x) =>
            x.id === circleId
              ? { ...x, currentRound: nextRound, myPaidThisRound: false }
              : x
          ),
        }));
        get().addToast(
          `Round ${c.currentRound} pot (${c.potAmount} ${c.asset}) distributed to @${winner} (Sim)`,
          'success'
        );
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

      verifySocialFollow: (followId, userHandle) => {
        const s = get();
        if (s.adminConfig.socialTasksEnabled === false) {
          get().addToast('Social campaign tasks are paused by Admin.', 'error');
          return;
        }
        const cleaned = userHandle.trim();
        if (!cleaned) {
          get().addToast('Enter your social handle or profile name to verify follow.', 'error');
          return;
        }
        const target = (s.socialFollows ?? SEED_SOCIAL_FOLLOWS).find((f) => f.id === followId);
        if (!target) return;
        const alreadyVerified = target.verified;
        const ts = new Date().toISOString().slice(11, 19) + ' UTC';
        set((cur) => ({
          socialFollows: (cur.socialFollows ?? SEED_SOCIAL_FOLLOWS).map((f) =>
            f.id === followId
              ? { ...f, userHandle: cleaned, verified: true, verifiedAt: ts }
              : f
          ),
          seasonPoints: alreadyVerified ? cur.seasonPoints : cur.seasonPoints + target.points,
        }));
        get().addToast(
          alreadyVerified
            ? `Updated ${target.platform} handle to "${cleaned}"`
            : `Verified ${target.title} (+${target.points} Season Points)`,
          'success'
        );
      },

      logSocialEngagement: (kind, note) => {
        const s = get();
        if (s.adminConfig.socialTasksEnabled === false) {
          get().addToast('Social campaign tasks are paused by Admin.', 'error');
          return;
        }
        const list = s.socialEngagements ?? SEED_SOCIAL_ENGAGEMENTS;
        const item = list.find((e) => e.kind === kind);
        if (!item) return;
        const nextCount = item.count + 1;
        const unlockedMilestone = !item.milestoneClaimed && nextCount >= item.minRequired;
        const earnedPts = item.pointsPerAction + (unlockedMilestone ? item.milestoneBonusPts : 0);
        const ts = new Date().toISOString().slice(11, 19) + ' UTC';
        set((cur) => ({
          socialEngagements: (cur.socialEngagements ?? SEED_SOCIAL_ENGAGEMENTS).map((e) =>
            e.kind === kind
              ? {
                  ...e,
                  count: nextCount,
                  milestoneClaimed: e.milestoneClaimed || nextCount >= e.minRequired,
                  lastLoggedAt: ts,
                }
              : e
          ),
          seasonPoints: cur.seasonPoints + earnedPts,
        }));
        const actionLabel = kind === 'like' ? 'Like' : kind === 'repost' ? 'Repost' : 'Comment';
        get().addToast(
          unlockedMilestone
            ? `3/${item.minRequired} ${actionLabel} milestone hit! +${earnedPts} Season Points${note ? ' · Saved note' : ''}`
            : `Logged ${actionLabel} #${nextCount} (+${earnedPts} Season Points — keep going!)`,
          'success'
        );
      },

      engageSocialPost: (postId, kind, commentNote) => {
        const s = get();
        if (s.adminConfig.socialTasksEnabled === false) {
          get().addToast('Social campaign tasks are paused by Admin.', 'error');
          return;
        }
        const posts = s.socialPosts ?? SEED_SOCIAL_POSTS;
        const post = posts.find((p) => p.id === postId);
        if (!post) return;
        if (kind === 'like' && post.likedByMe) return;
        if (kind === 'repost' && post.repostedByMe) return;
        if (kind === 'comment' && post.commentedByMe) return;
        if (kind === 'comment' && !commentNote?.trim()) {
          get().addToast('Write a short comment or feedback note before posting.', 'error');
          return;
        }

        set((cur) => ({
          socialPosts: (cur.socialPosts ?? SEED_SOCIAL_POSTS).map((p) =>
            p.id === postId
              ? {
                  ...p,
                  likedByMe: kind === 'like' ? true : p.likedByMe,
                  repostedByMe: kind === 'repost' ? true : p.repostedByMe,
                  commentedByMe: kind === 'comment' ? true : p.commentedByMe,
                  myCommentNote: kind === 'comment' ? commentNote?.trim() : p.myCommentNote,
                }
              : p
          ),
        }));
        get().logSocialEngagement(kind, commentNote);
      },

      claimSocialCommunityBadge: () => {
        const s = get();
        if (s.claimedTrackBadges.includes('TRK-SOCIAL')) return;
        const followsDone = (s.socialFollows ?? SEED_SOCIAL_FOLLOWS).every((f) => f.verified);
        const engDone = (s.socialEngagements ?? SEED_SOCIAL_ENGAGEMENTS).every(
          (e) => e.count >= e.minRequired
        );
        if (!followsDone || !engDone) {
          get().addToast(
            'Follow Twitter, Telegram & LinkedIn and complete 3+ Likes, Reposts & Comments first.',
            'error'
          );
          return;
        }
        get().claimCampaignBadge('TRK-SOCIAL', 'Genesis Community Voice', 250);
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
          synthAssets: SEED_SYNTHETICS,
          synthHoldings: SEED_SYNTH_HOLDINGS,
          supplyInvoices: SEED_SUPPLY_CHAIN_INVOICES,
          circles: SEED_SAVINGS_CIRCLES,
          quests: SEED_QUESTS,
          socialFollows: SEED_SOCIAL_FOLLOWS,
          socialEngagements: SEED_SOCIAL_ENGAGEMENTS,
          socialPosts: SEED_SOCIAL_POSTS,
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

      eraseAllLocalData: () => {
        try {
          localStorage.removeItem('onchainone-testnet-store-v2');
        } catch {
          // ignore storage access issues
        }
        get().resetDemoData();
        set({
          privacyPrefs: {
            telemetryOptIn: false,
            leaderboardOptIn: false,
            hideBalances: false,
            strictAllowlistMode: false,
          },
        });
        get().addToast('Local browser storage wiped & reset to clean defaults (Right to Erasure)', 'info');
      },

      // ==========================================
      // COMPREHENSIVE ADMIN MANUAL CONTROLS
      // ==========================================
      adminSetGlobalFlag: (key, val) => {
        set((s) => ({
          adminConfig: { ...s.adminConfig, [key]: val },
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Global Controls',
              action: `Set ${key}`,
              detail: `Changed ${key} to ${String(val)}`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Admin updated ${key}: ${val ? 'ON' : 'OFF'}`, 'info');
      },

      adminSetHomepageAnnouncement: (msg) => {
        set((s) => ({
          adminConfig: { ...s.adminConfig, homepageAnnouncement: msg },
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Home Hub',
              action: 'Updated Homepage Announcement',
              detail: msg || '(Cleared announcement)',
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast('Updated Home Page announcement', 'success');
      },

      adminSetModuleConfig: (moduleId, patch) => {
        set((s) => {
          const prev = s.adminConfig.moduleConfigs[moduleId] ?? { status: 'Active' as ModuleAdminStatus, notice: '' };
          const nextCfg = { ...prev, ...patch };
          return {
            adminConfig: {
              ...s.adminConfig,
              moduleConfigs: { ...s.adminConfig.moduleConfigs, [moduleId]: nextCfg },
            },
            adminAuditLog: [
              {
                id: `AUD-${Date.now().toString().slice(-4)}`,
                timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
                section: 'Modules Switchboard',
                action: `Module "${moduleId}" updated`,
                detail: `Status: ${nextCfg.status}${nextCfg.notice ? ` · Notice: ${nextCfg.notice}` : ''}`,
              },
              ...s.adminAuditLog,
            ].slice(0, 150),
          };
        });
        get().addToast(`Updated module config for ${moduleId}`, 'success');
      },

      adminResetAllModules: () => {
        set((s) => ({
          adminConfig: {
            ...s.adminConfig,
            globalMaintenanceMode: false,
            moduleConfigs: Object.fromEntries(
              ADMIN_MODULE_REGISTRY.map((m) => [
                m.id,
                { status: m.defaultStatus, notice: '', feeBpsOverride: m.id === 'dex' ? 12 : undefined },
              ])
            ),
          },
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Modules Switchboard',
              action: 'Reset All Module Controls',
              detail: 'Restored all 24 modules to default Active/Simulated state.',
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast('All modules restored to default settings', 'info');
      },

      adminSetFaucetAmount: (asset, amount) => {
        const clean = Math.max(0, amount);
        set((s) => ({
          adminConfig: {
            ...s.adminConfig,
            faucetDripAmounts: { ...s.adminConfig.faucetDripAmounts, [asset]: clean },
          },
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Faucet Config',
              action: `Updated ${asset} drip`,
              detail: `Set faucet allocation for ${asset} to ${clean}`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Faucet drip for ${asset} set to ${clean}`, 'success');
      },

      adminAdjustBalance: async (asset, mode, amount, note) => {
        const s = get();
        const curBal = s.balances[asset];
        const nextBal =
          mode === 'mint'
            ? Number((curBal + amount).toFixed(4))
            : mode === 'burn'
            ? Number(Math.max(0, curBal - amount).toFixed(4))
            : Number(Math.max(0, amount).toFixed(4));
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type: 'Admin Override',
          title: `Admin ${mode.toUpperCase()} ${amount} ${asset}`,
          plainReceipt: note || `Admin manually executed ${mode} on ${asset} (New balance: ${nextBal}).`,
          from: 'AdminConsole',
          to: s.identity.username,
          asset,
          amount,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000303',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          balances: { ...cur.balances, [asset]: nextBal },
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Treasury & Balances',
              action: `${mode.toUpperCase()} ${asset}`,
              detail: `${curBal} → ${nextBal} ${asset} (${note || 'Manual adjustment'})`,
            },
            ...cur.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Updated ${asset} balance to ${nextBal}`, 'success');
      },

      adminResetDailySpent: () => {
        set((s) => ({
          dailySpentInr: 0,
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Treasury & Guardrails',
              action: 'Reset Daily Spent Counter',
              detail: 'Cleared dailySpentInr to ₹0.',
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast('Daily spent counter reset to 0', 'info');
      },

      adminUpdateVault: (vaultId, patch) => {
        set((s) => ({
          vaults: s.vaults.map((v) => (v.id === vaultId ? { ...v, ...patch } : v)),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Savings Vaults',
              action: `Edited Vault ${vaultId}`,
              detail: JSON.stringify(patch),
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Updated vault ${vaultId}`, 'success');
      },

      adminDeleteVault: (vaultId) => {
        set((s) => ({
          vaults: s.vaults.filter((v) => v.id !== vaultId),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Savings Vaults',
              action: `Deleted Vault ${vaultId}`,
              detail: `Removed vault ${vaultId} from active account.`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Removed vault ${vaultId}`, 'info');
      },

      adminResolveSubAccount: (subId, action, topupAmount = 500) => {
        set((s) => ({
          subAccounts: s.subAccounts.map((sa) => {
            if (sa.id !== subId) return sa;
            if (action === 'approve') {
              return {
                ...sa,
                balance: sa.balance + (sa.pendingApprovalAmount ?? 0),
                pendingApprovalAmount: undefined,
                pendingReason: undefined,
              };
            }
            if (action === 'reject') {
              return { ...sa, pendingApprovalAmount: undefined, pendingReason: undefined };
            }
            return { ...sa, balance: sa.balance + topupAmount };
          }),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Sub-Accounts',
              action: `Sub-account ${action}`,
              detail: `Executed ${action} on ${subId}`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Sub-account ${subId}: ${action} applied`, 'success');
      },

      adminUpdateIdentity: (patch) => {
        set((s) => ({
          identity: { ...s.identity, ...patch },
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Identity & Score',
              action: 'Manual Identity Override',
              detail: `Updated ${Object.keys(patch).join(', ')}`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast('Identity & score updated manually', 'success');
      },

      adminAddSanction: (handleOrAddress) => {
        const clean = handleOrAddress.trim().toLowerCase();
        if (!clean) return;
        set((s) => ({
          sanctionsBlockedList: s.sanctionsBlockedList.includes(clean)
            ? s.sanctionsBlockedList
            : [...s.sanctionsBlockedList, clean],
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Compliance & Sanctions',
              action: 'Blocked Handle/Address',
              detail: `Added "${clean}" to screening blocklist.`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Added "${clean}" to sanctions screening list`, 'warning');
      },

      adminRemoveSanction: (handleOrAddress) => {
        set((s) => ({
          sanctionsBlockedList: s.sanctionsBlockedList.filter((x) => x !== handleOrAddress),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Compliance & Sanctions',
              action: 'Unblocked Handle/Address',
              detail: `Removed "${handleOrAddress}" from screening blocklist.`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Removed "${handleOrAddress}" from blocklist`, 'info');
      },

      adminToggleGuardianVerified: (guardianId) => {
        set((s) => ({
          guardians: s.guardians.map((g) =>
            g.id === guardianId ? { ...g, verified: !g.verified } : g
          ),
        }));
        get().addToast('Toggled guardian verification state', 'info');
      },

      adminRemoveGuardian: (guardianId) => {
        set((s) => ({
          guardians: s.guardians.filter((g) => g.id !== guardianId),
        }));
        get().addToast('Removed guardian', 'info');
      },

      adminForceMilestoneStatus: (jobId, milestoneId, status) => {
        set((s) => ({
          jobs: s.jobs.map((j) =>
            j.id === jobId
              ? {
                  ...j,
                  milestones: j.milestones.map((m) =>
                    m.id === milestoneId ? { ...m, status } : m
                  ),
                }
              : j
          ),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Freelancer Escrow',
              action: `Milestone → ${status}`,
              detail: `Forced ${jobId}/${milestoneId} to ${status}`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Milestone ${milestoneId} forced to ${status}`, 'success');
      },

      adminForceResolveDispute: (jobId, ruling) => {
        set((s) => ({
          jobs: s.jobs.map((j) =>
            j.id === jobId
              ? {
                  ...j,
                  dispute: {
                    reason: j.dispute?.reason ?? 'Admin Arbitrator Review',
                    votesForClient: j.dispute?.votesForClient ?? 1,
                    votesForFreelancer: j.dispute?.votesForFreelancer ?? 1,
                    resolved: true,
                    ruling,
                  },
                }
              : j
          ),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Escrow Arbitration',
              action: `Resolved Dispute ${jobId}`,
              detail: ruling,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Resolved dispute on ${jobId}`, 'success');
      },

      adminForceExecutePayroll: (approvalId) => {
        set((s) => ({
          payrollApprovals: s.payrollApprovals.map((p) =>
            p.id === approvalId ? { ...p, approvals: p.requiredApprovals, executed: true } : p
          ),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Payroll Multi-Sig',
              action: `Executed Batch ${approvalId}`,
              detail: 'Admin quorum override completed.',
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Executed payroll approval ${approvalId}`, 'success');
      },

      adminRemoveTeamMember: (memberId) => {
        set((s) => ({
          teamMembers: s.teamMembers.filter((m) => m.id !== memberId),
        }));
        get().addToast('Removed team member from payroll roster', 'info');
      },

      adminUpdateMerchantProduct: (productId, patch) => {
        set((s) => ({
          merchantProducts: s.merchantProducts.map((p) =>
            p.id === productId ? { ...p, ...patch } : p
          ),
        }));
        get().addToast('Updated merchant SKU', 'success');
      },

      adminDeleteMerchantProduct: (productId) => {
        set((s) => ({
          merchantProducts: s.merchantProducts.filter((p) => p.id !== productId),
        }));
        get().addToast('Removed merchant SKU', 'info');
      },

      adminSetOrderStatus: (orderId, status) => {
        set((s) => ({
          merchantOrders: s.merchantOrders.map((o) =>
            o.id === orderId ? { ...o, status } : o
          ),
        }));
        get().addToast(`Order ${orderId} set to ${status}`, 'success');
      },

      adminAdvanceSupplyInvoice: (invoiceId, status) => {
        set((s) => ({
          supplyInvoices: s.supplyInvoices.map((i) =>
            i.id === invoiceId ? { ...i, status } : i
          ),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Supply Chain',
              action: `Invoice ${invoiceId} → ${status}`,
              detail: `Updated lifecycle stage manually.`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Invoice ${invoiceId} set to ${status}`, 'success');
      },

      adminUpdatePool: (poolId, patch) => {
        set((s) => ({
          pools: s.pools.map((p) => (p.id === poolId ? { ...p, ...patch } : p)),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'DEX Pools',
              action: `Updated Pool ${poolId}`,
              detail: JSON.stringify(patch),
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Updated liquidity pool ${poolId}`, 'success');
      },

      adminToggleMarketVerified: (symbol) => {
        set((s) => ({
          markets: s.markets.map((m) =>
            m.symbol === symbol ? { ...m, verified: !m.verified, isNew: false } : m
          ),
        }));
        get().addToast(`Toggled verified badge for ${symbol}`, 'info');
      },

      adminUpdateMarketListing: (symbol, patch) => {
        set((s) => ({
          markets: s.markets.map((m) => (m.symbol === symbol ? { ...m, ...patch } : m)),
        }));
        get().addToast(`Updated market data for ${symbol}`, 'success');
      },

      adminDeleteMarketListing: (symbol) => {
        set((s) => ({
          markets: s.markets.filter((m) => m.symbol !== symbol),
        }));
        get().addToast(`Removed ${symbol} from Markets directory`, 'info');
      },

      adminAdjustSynthMarket: (symbol, mode, value) => {
        if (mode === 'setCash') {
          set({ synthCashTusd: Math.max(0, value) });
          get().addToast(`Paper trading virtual cash set to ${value} tUSD`, 'success');
          return;
        }
        set((s) => ({
          synthAssets: s.synthAssets.map((a) => {
            if (symbol !== 'ALL' && a.symbol !== symbol) return a;
            if (mode === 'setPrice') {
              return { ...a, priceUsd: Math.max(1, value) };
            }
            const nextPrice = Number(Math.max(1, a.priceUsd * (1 + value / 100)).toFixed(2));
            return { ...a, priceUsd: nextPrice, changePct: value };
          }),
        }));
        get().addToast(`Adjusted synthetic market (${symbol})`, 'success');
      },

      adminSetCorridorFeeOverride: (corridorId, feePct) => {
        set((s) => ({
          adminConfig: {
            ...s.adminConfig,
            corridorFeeOverrides: {
              ...s.adminConfig.corridorFeeOverrides,
              [corridorId]: Math.max(0, feePct),
            },
          },
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Remittance Corridors',
              action: `Fee override ${corridorId}`,
              detail: `Set simulated spread fee to ${feePct}%`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Updated corridor ${corridorId} fee to ${feePct}%`, 'success');
      },

      adminSetRemittanceStage: (rmtId, stage) => {
        set((s) => ({
          remittances: s.remittances.map((r) => (r.id === rmtId ? { ...r, stage } : r)),
        }));
        get().addToast(`Remittance ${rmtId} stage → ${stage}`, 'info');
      },

      adminToggleQuest: (questId) => {
        set((s) => ({
          quests: s.quests.map((q) =>
            q.id === questId ? { ...q, completed: !q.completed } : q
          ),
        }));
        get().addToast(`Toggled quest ${questId} completion`, 'info');
      },

      adminSetCampaignStats: (seasonPoints, referralCount) => {
        set((s) => ({
          seasonPoints: Math.max(0, seasonPoints),
          referralCount: Math.max(0, referralCount),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Genesis Campaign',
              action: 'Manual Campaign Adjustment',
              detail: `Points: ${seasonPoints} · Referrals: ${referralCount}`,
            },
            ...s.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast('Updated Season Points & referrals', 'success');
      },

      adminToggleSocialFollow: (followId) => {
        set((s) => ({
          socialFollows: (s.socialFollows ?? SEED_SOCIAL_FOLLOWS).map((f) =>
            f.id === followId
              ? {
                  ...f,
                  verified: !f.verified,
                  verifiedAt: !f.verified
                    ? new Date().toISOString().slice(11, 19) + ' UTC'
                    : undefined,
                }
              : f
          ),
        }));
        get().addToast(`Admin toggled social follow ${followId}`, 'info');
      },

      adminSetSocialEngagementCount: (kind, count) => {
        const clean = Math.max(0, Math.floor(count));
        set((s) => ({
          socialEngagements: (s.socialEngagements ?? SEED_SOCIAL_ENGAGEMENTS).map((e) =>
            e.kind === kind
              ? {
                  ...e,
                  count: clean,
                  milestoneClaimed: clean >= e.minRequired,
                }
              : e
          ),
        }));
        get().addToast(`Admin set ${kind} engagement count → ${clean}`, 'success');
      },

      adminUpdateSocialChannelUrl: (followId, channelHandle, url) => {
        set((s) => ({
          socialFollows: (s.socialFollows ?? SEED_SOCIAL_FOLLOWS).map((f) =>
            f.id === followId
              ? {
                  ...f,
                  channelHandle: channelHandle.trim() || f.channelHandle,
                  url: url.trim() || f.url,
                }
              : f
          ),
        }));
        get().addToast(`Updated official social channel ${followId}`, 'success');
      },

      adminAddSocialPost: (platform, title, excerpt) => {
        if (!title.trim()) return;
        const urlMap = {
          twitter: 'https://x.com/OnChainOne',
          telegram: 'https://t.me/OnChainOneOfficial',
          linkedin: 'https://www.linkedin.com/company/onchainone',
        };
        set((s) => ({
          socialPosts: [
            {
              id: `POST-${Date.now().toString().slice(-3)}`,
              platform,
              title: title.trim(),
              excerpt: excerpt.trim() || 'Engage regularly with Like, Repost, and Comment (3x+ target).',
              publishedAt: 'Just now · Admin Published',
              url: urlMap[platform],
              likedByMe: false,
              repostedByMe: false,
              commentedByMe: false,
            },
            ...(s.socialPosts ?? SEED_SOCIAL_POSTS),
          ],
        }));
        get().addToast('Published new social campaign post', 'success');
      },

      adminResetSocialTasks: () => {
        set((s) => ({
          socialFollows: SEED_SOCIAL_FOLLOWS,
          socialEngagements: SEED_SOCIAL_ENGAGEMENTS,
          socialPosts: SEED_SOCIAL_POSTS,
          claimedTrackBadges: s.claimedTrackBadges.filter((id) => id !== 'TRK-SOCIAL'),
        }));
        get().addToast('Reset all social tasks to default state', 'info');
      },

      adminCreateProposal: (title, summary) => {
        if (!title.trim()) return;
        set((s) => ({
          proposals: [
            {
              id: `OIP-0${s.proposals.length + 1}`,
              title: title.trim(),
              summary: summary.trim() || 'Admin-created testnet governance proposal.',
              votesFor: 1000,
              votesAgainst: 0,
            },
            ...s.proposals,
          ],
        }));
        get().addToast('Created new OIP governance proposal', 'success');
      },

      adminInjectGovernanceVotes: (proposalId, side, weight) => {
        set((s) => ({
          proposals: s.proposals.map((p) =>
            p.id === proposalId
              ? {
                  ...p,
                  votesFor: p.votesFor + (side === 'For' ? weight : 0),
                  votesAgainst: p.votesAgainst + (side === 'Against' ? weight : 0),
                }
              : p
          ),
        }));
        get().addToast(`Injected ${weight} ${side} votes on ${proposalId}`, 'info');
      },

      adminSetStakedOco: (amount) => {
        set({ stakedOco: Math.max(0, amount) });
        get().addToast(`Staked OCO set to ${amount}`, 'success');
      },

      adminInjectCustomTx: async ({ title, type, asset, amount, from, to }) => {
        const s = get();
        const nextBlock = (s.blocks[0]?.number ?? 19482315) + 1;
        const receipt = await buildSimulatedTx({
          type,
          title,
          plainReceipt: `Admin console injected simulated ledger event: ${title} (${amount} ${asset}).`,
          from,
          to,
          asset,
          amount,
          nextBlock,
          contractAddress: '0x4337000000000000000000000000000000000808',
        });
        set((cur) => ({
          ...appendTx(cur, receipt.tx, receipt.blockNumber),
          adminAuditLog: [
            {
              id: `AUD-${Date.now().toString().slice(-4)}`,
              timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
              section: 'Mock Block Explorer',
              action: 'Injected Block & Tx',
              detail: `${type}: ${title} (${amount} ${asset})`,
            },
            ...cur.adminAuditLog,
          ].slice(0, 150),
        }));
        get().addToast(`Appended block #${nextBlock} with custom transaction`, 'success');
      },

      adminBulkSetRegionFlags: (key, val) => {
        set((s) => {
          const updated = { ...s.regionFlags };
          for (const reg of REGION_LIST) {
            updated[reg.code] = { ...updated[reg.code], [key]: val };
          }
          return {
            regionFlags: updated,
            adminAuditLog: [
              {
                id: `AUD-${Date.now().toString().slice(-4)}`,
                timestamp: new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC',
                section: '14-Region Matrix',
                action: `Bulk set ${key} → ${val}`,
                detail: 'Applied across all 14 global regions.',
              },
              ...s.adminAuditLog,
            ].slice(0, 150),
          };
        });
        get().addToast(`All 14 regions set ${key} → ${val}`, 'success');
      },

      adminClearAuditLog: () => {
        set({ adminAuditLog: [] });
        get().addToast('Cleared Admin audit trail', 'info');
      },
    }),
    {
      name: 'onchainone-testnet-store-v2',
      partialize: (state) => {
        const { toasts: _ignored, ...rest } = state;
        return rest;
      },
      merge: (persistedState, currentState) => {
        const persisted = (persistedState ?? {}) as Partial<OnChainOneState>;
        return {
          ...currentState,
          ...persisted,
          adminConfig: {
            ...currentState.adminConfig,
            ...(persisted.adminConfig ?? {}),
            socialTasksEnabled: persisted.adminConfig?.socialTasksEnabled ?? true,
          },
          socialFollows:
            Array.isArray(persisted.socialFollows) && persisted.socialFollows.length > 0
              ? persisted.socialFollows
              : SEED_SOCIAL_FOLLOWS,
          socialEngagements:
            Array.isArray(persisted.socialEngagements) && persisted.socialEngagements.length > 0
              ? persisted.socialEngagements
              : SEED_SOCIAL_ENGAGEMENTS,
          socialPosts:
            Array.isArray(persisted.socialPosts) && persisted.socialPosts.length > 0
              ? persisted.socialPosts
              : SEED_SOCIAL_POSTS,
        };
      },
    }
  )
);
