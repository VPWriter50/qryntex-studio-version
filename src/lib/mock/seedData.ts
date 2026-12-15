import { AssetSymbol } from '../config';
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
} from '../../types/onchainone';

export const SEED_IDENTITY: UserIdentity = {
  onboarded: true,
  contact: 'aarav.demo@onchainone.test',
  username: 'aarav.onchain',
  smartAccountAddress: '0x71c7656ec7ab88b098defb751b7401b5f6d8976f',
  passkeyLabel: 'Device Passkey (Simulated)',
  humanScore: 86,
  testConsentAccepted: true,
  language: 'en',
  region: 'IND',
  badges: ['Passkey Enabled', 'Human Verified (Sim)', 'Early Testnet Builder'],
};

export const SEED_BALANCES: Record<AssetSymbol, number> = {
  tUSD: 2450.0,
  tINR: 85400.0,
  tAED: 3200.0,
  tETH: 0.85,
  tBTC: 0.042,
  OCO: 1800.0,
};

export const SEED_BLOCKS: BlockRecord[] = [
  { number: 19482315, hash: '0x9a11e0c4f8b2d7193a84f2c90e4471b2e6c88a01', timestamp: '2026-12-15 00:52:10 UTC', txCount: 2, gasUsed: 'Sponsored' },
  { number: 19482314, hash: '0x4b72c9f1a0e3d5182c74b9a81f5562c1d9e03b22', timestamp: '2026-12-15 00:46:32 UTC', txCount: 1, gasUsed: 'Sponsored' },
  { number: 19482313, hash: '0x8d04a1e2b9c7f6041a63e8d72a6653b0c8f14c33', timestamp: '2026-12-15 00:38:04 UTC', txCount: 1, gasUsed: 'Sponsored' },
];

export const SEED_TRANSACTIONS: LedgerTx[] = [
  {
    id: 'TX-101',
    txHash: '0x8f41c09e2d74b518a390f4c2198e77b654a10f9d22c8e74b1a09d8c7b6a5f401',
    blockNumber: 19482315,
    timestamp: '2026-12-15 00:52:10 UTC',
    type: 'Merchant Checkout',
    title: 'Paid Demo Merchant Store · Filter Coffee + Almond Cookie',
    plainReceipt: 'You paid 180 tINR to @localstore.demo with Sponsored gas (Testnet).',
    from: 'aarav.onchain',
    to: 'localstore.demo',
    asset: 'tINR',
    amount: 180,
    inrEquivalent: 180,
    gasLabel: 'Sponsored (ERC-4337 Paymaster Sim)',
    status: 'Confirmed',
    contractAddress: '0x4337000000000000000000000000000000000505',
  },
  {
    id: 'TX-102',
    txHash: '0x3a92d81f4c60e527b180a9d3487f66c543b21e8a11d7f63a0b98c7d6e5f4a302',
    blockNumber: 19482314,
    timestamp: '2026-12-15 00:46:32 UTC',
    type: 'Remittance',
    title: 'Remittance Corridor: UAE → India (tAED → tINR)',
    plainReceipt: 'Received 1,000 tAED converted to 23,000 tINR via simulated off-ramp corridor.',
    from: 'dubai.sender',
    to: 'aarav.onchain',
    asset: 'tINR',
    amount: 23000,
    inrEquivalent: 23000,
    gasLabel: 'Sponsored (ERC-4337 Paymaster Sim)',
    status: 'Confirmed',
    contractAddress: '0x4337000000000000000000000000000000000606',
  },
  {
    id: 'TX-103',
    txHash: '0x7c18b53e9a41d602f370c8b4596a55d432c32f7b00e6a52f9c87d6e5f4a3b203',
    blockNumber: 19482313,
    timestamp: '2026-12-15 00:38:04 UTC',
    type: 'Escrow Fund',
    title: 'Funded Milestone 1: Mobile App Audit UI',
    plainReceipt: 'Locked 450 tUSD inside Milestone Escrow until delivery approval.',
    from: 'aarav.onchain',
    to: 'MilestoneEscrow Contract',
    asset: 'tUSD',
    amount: 450,
    inrEquivalent: 38025,
    gasLabel: 'Sponsored (ERC-4337 Paymaster Sim)',
    status: 'Confirmed',
    contractAddress: '0x4337000000000000000000000000000000000404',
  },
];

export const SEED_PAYMENT_LINKS: PaymentLink[] = [
  {
    id: 'PL-201',
    title: 'UI Design Retainer Deposit',
    amount: 250,
    asset: 'tUSD',
    recipientHandle: 'aarav.onchain',
    status: 'Active',
    createdAt: '2026-12-14',
  },
  {
    id: 'PL-202',
    title: 'Bengaluru Meetup Split Share',
    amount: 650,
    asset: 'tINR',
    recipientHandle: 'aarav.onchain',
    status: 'Active',
    createdAt: '2026-12-13',
  },
];

export const SEED_SCHEDULED_PAYMENTS: ScheduledPayment[] = [
  {
    id: 'SCH-01',
    toHandle: 'cloudnode.demo',
    amount: 45,
    asset: 'tUSD',
    cadence: 'Monthly',
    nextRun: '2027-01-01',
    active: true,
  },
  {
    id: 'SCH-02',
    toHandle: 'family.aarav',
    amount: 5000,
    asset: 'tINR',
    cadence: 'Weekly',
    nextRun: '2026-12-21',
    active: true,
  },
];

export const SEED_VAULTS: SavingsVault[] = [
  {
    id: 'VLT-01',
    name: 'Emergency Cushion Vault (Sim)',
    asset: 'tUSD',
    balance: 1200,
    goalAmount: 3000,
    simApyPct: 4.5,
    roundUpEnabled: true,
  },
  {
    id: 'VLT-02',
    name: 'Diwali & Travel INR Goal (Sim)',
    asset: 'tINR',
    balance: 42000,
    goalAmount: 100000,
    simApyPct: 6.0,
    roundUpEnabled: true,
  },
];

export const SEED_SUBACCOUNTS: SubAccount[] = [
  {
    id: 'SUB-01',
    name: 'Family Household Allowance',
    role: 'Family',
    allowanceAsset: 'tINR',
    balance: 18500,
    approvalThreshold: 5000,
    pendingApprovalAmount: 7200,
    pendingReason: 'Home Appliances Purchase (Demo)',
  },
  {
    id: 'SUB-02',
    name: 'Ops & Cloud Sandbox Wallet',
    role: 'Business',
    allowanceAsset: 'tUSD',
    balance: 850,
    approvalThreshold: 300,
  },
];

export const SEED_GUARDIANS: Guardian[] = [
  { id: 'G-1', name: 'Priya Sharma (Spouse)', handle: 'priya.onchain', verified: true },
  { id: 'G-2', name: 'Rohan Nair (Co-Founder)', handle: 'rohan.onchain', verified: true },
];

export const SEED_JOBS: FreelancerJob[] = [
  {
    id: 'JOB-301',
    title: 'Design System & Mobile Accessibility Audit',
    clientHandle: 'aarav.onchain',
    freelancerHandle: 'ananya.design',
    asset: 'tUSD',
    budget: 900,
    proposalNote: 'Includes design tokens, screen-reader audit, and mobile bottom-bar flows.',
    milestones: [
      { id: 'M-1', title: 'Component Audit & Spec', amount: 450, status: 'Funded', deliverableNote: 'Submitted UX checklist v1.2' },
      { id: 'M-2', title: 'Final Interactive QA', amount: 450, status: 'Pending Fund' },
    ],
  },
  {
    id: 'JOB-302',
    title: 'Smart Account Paymaster Stress Test',
    clientHandle: 'studio.kerala',
    freelancerHandle: 'aarav.onchain',
    asset: 'tUSD',
    budget: 600,
    proposalNote: 'Benchmark sponsored ERC-4337 bundler throughput on Base Sepolia.',
    milestones: [
      { id: 'M-3', title: 'Load Test Report', amount: 600, status: 'Delivered', deliverableNote: 'Attached benchmark CSV and trace logs' },
    ],
  },
];

export const SEED_TEAM_MEMBERS: TeamMember[] = [
  { id: 'TM-1', name: 'Ananya Deshmukh', handle: 'ananya.design', role: 'Lead Product Designer', splitPct: 35, monthlySalary: 1400, asset: 'tUSD' },
  { id: 'TM-2', name: 'Kabir Verma', handle: 'kabir.solidity', role: 'Protocol Engineer', splitPct: 40, monthlySalary: 1600, asset: 'tUSD' },
  { id: 'TM-3', name: 'Meera Iyer', handle: 'meera.ops', role: 'Compliance & Ops', splitPct: 25, monthlySalary: 85000, asset: 'tINR' },
];

export const SEED_STREAMS: SalaryStream[] = [
  {
    id: 'STR-01',
    recipientHandle: 'ananya.design',
    recipientName: 'Ananya Deshmukh',
    asset: 'tUSD',
    totalAmount: 1400,
    perSecondRate: 0.00054,
    startedAtMs: Date.now() - 1000 * 60 * 60 * 12,
    claimedAmount: 12.5,
    active: true,
  },
  {
    id: 'STR-02',
    recipientHandle: 'kabir.solidity',
    recipientName: 'Kabir Verma',
    asset: 'tUSD',
    totalAmount: 1600,
    perSecondRate: 0.00062,
    startedAtMs: Date.now() - 1000 * 60 * 60 * 8,
    claimedAmount: 8.0,
    active: true,
  },
];

export const SEED_PAYROLL_APPROVALS: PayrollApproval[] = [
  {
    id: 'PA-01',
    title: 'December Mid-Month Contributor Batch',
    totalAmount: 3000,
    asset: 'tUSD',
    approvals: 1,
    requiredApprovals: 2,
    executed: false,
  },
];

export const SEED_MERCHANT_PRODUCTS: MerchantProduct[] = [
  { id: 'PRD-1', name: 'Artisan Espresso Roast (250g)', description: 'Fresh single-origin Chikmagalur coffee bag', price: 180, asset: 'tINR', category: 'Demo Merchant Store' },
  { id: 'PRD-2', name: 'Cold Brew + Almond Cookie Combo', description: 'Signature Bengaluru studio café combo', price: 220, asset: 'tINR', category: 'Demo Merchant Store' },
  { id: 'PRD-3', name: 'Filter Coffee + Ragi Cookie', description: 'South Indian brass-tumbler filter coffee', price: 140, asset: 'tINR', category: 'Demo Merchant Store' },
  { id: 'PRD-4', name: 'Pro API Sandbox Pass (Monthly)', description: 'Testnet merchant webhook simulator tier', price: 15, asset: 'tUSD', category: 'SaaS Demo' },
];

export const SEED_MERCHANT_ORDERS: MerchantOrder[] = [
  {
    id: 'ORD-901',
    productName: 'Cold Brew + Almond Cookie Combo',
    buyerHandle: 'aarav.onchain',
    amount: 180,
    asset: 'tINR',
    status: 'Settled',
    txHash: '0x8f41c09e2d74b518a390f4c2198e77b654a10f9d22c8e74b1a09d8c7b6a5f401',
    timestamp: '2026-12-15 00:52 UTC',
  },
];

export const SEED_WEBHOOKS: WebhookLog[] = [
  { id: 'WH-01', event: 'checkout.completed', endpoint: 'https://demo-store.local/webhooks/onchainone', statusCode: 200, timestamp: '00:52:11 UTC' },
  { id: 'WH-02', event: 'subscription.dunning', endpoint: 'https://demo-store.local/webhooks/billing', statusCode: 200, timestamp: '00:14:05 UTC' },
];

export const SEED_SUBSCRIPTIONS: MerchantSubscription[] = [
  { id: 'SUBS-01', customerHandle: 'rohan.onchain', planName: 'Coffee Club Pass (Weekly)', amount: 420, asset: 'tINR', status: 'Active' },
  { id: 'SUBS-02', customerHandle: 'vikram.dev', planName: 'Pro API Sandbox Pass', amount: 15, asset: 'tUSD', status: 'Dunning' },
];

export const REMITTANCE_CORRIDORS = [
  { id: 'uae-in', region: 'UAE', label: 'UAE → India', sendAsset: 'tAED' as AssetSymbol, rateToInr: 23.0, wireFeePct: 3.4, wiseFeePct: 0.72, wuFeePct: 2.8, simFeePct: 0.12, eta: '~4 seconds (Testnet)' },
  { id: 'us-in', region: 'USA', label: 'USA → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.8, wiseFeePct: 0.65, wuFeePct: 2.5, simFeePct: 0.1, eta: '~4 seconds (Testnet)' },
  { id: 'eu-in', region: 'EU', label: 'EU → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.5, wiseFeePct: 0.61, wuFeePct: 2.4, simFeePct: 0.11, eta: '~4 seconds (Testnet)' },
  { id: 'uk-in', region: 'UK', label: 'UK → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.6, wiseFeePct: 0.62, wuFeePct: 2.6, simFeePct: 0.12, eta: '~4 seconds (Testnet)' },
  { id: 'sg-in', region: 'SINGAPORE', label: 'Singapore → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.1, wiseFeePct: 0.58, wuFeePct: 2.2, simFeePct: 0.1, eta: '~4 seconds (Testnet)' },
  { id: 'my-in', region: 'MALAY', label: 'Malaysia → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.3, wiseFeePct: 0.68, wuFeePct: 2.5, simFeePct: 0.12, eta: '~4 seconds (Testnet)' },
  { id: 'jp-in', region: 'JAP', label: 'Japan → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.7, wiseFeePct: 0.74, wuFeePct: 2.7, simFeePct: 0.12, eta: '~4 seconds (Testnet)' },
  { id: 'kr-in', region: 'SKOREA', label: 'South Korea → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.6, wiseFeePct: 0.71, wuFeePct: 2.6, simFeePct: 0.12, eta: '~4 seconds (Testnet)' },
  { id: 'hk-in', region: 'HK', label: 'Hong Kong → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.2, wiseFeePct: 0.60, wuFeePct: 2.3, simFeePct: 0.1, eta: '~4 seconds (Testnet)' },
  { id: 'au-in', region: 'AUS', label: 'Australia → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.5, wiseFeePct: 0.63, wuFeePct: 2.4, simFeePct: 0.11, eta: '~4 seconds (Testnet)' },
  { id: 'nz-in', region: 'NZ', label: 'New Zealand → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.6, wiseFeePct: 0.67, wuFeePct: 2.6, simFeePct: 0.12, eta: '~4 seconds (Testnet)' },
  { id: 'ca-in', region: 'CANADA', label: 'Canada → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 3.7, wiseFeePct: 0.66, wuFeePct: 2.5, simFeePct: 0.11, eta: '~4 seconds (Testnet)' },
  { id: 'latam-in', region: 'LATAM', label: 'LATAM → India', sendAsset: 'tUSD' as AssetSymbol, rateToInr: 84.5, wireFeePct: 4.1, wiseFeePct: 0.85, wuFeePct: 3.1, simFeePct: 0.14, eta: '~5 seconds (Testnet)' },
];

export const SEED_REMITTANCES: RemittanceTransfer[] = [
  {
    id: 'RMT-401',
    corridor: 'UAE → India',
    senderCountry: 'UAE',
    recipientHandle: 'aarav.onchain',
    sendAmount: 1000,
    sendAsset: 'tAED',
    receiveInr: 23000,
    feeSavedInr: 745,
    stage: 'Delivered',
    txHash: '0x3a92d81f4c60e527b180a9d3487f66c543b21e8a11d7f63a0b98c7d6e5f4a302',
    createdAt: '2026-12-15 00:46 UTC',
  },
];

export const SEED_POOLS: LiquidityPool[] = [
  { id: 'pool-tusd-tinr', tokenA: 'tUSD', tokenB: 'tINR', reserveA: 240000, reserveB: 20280000, aprSimPct: 3.8, isStableFx: true, myLpShares: 120 },
  { id: 'pool-taed-tinr', tokenA: 'tAED', tokenB: 'tINR', reserveA: 480000, reserveB: 11040000, aprSimPct: 4.2, isStableFx: true, myLpShares: 0 },
  { id: 'pool-teth-tusd', tokenA: 'tETH', tokenB: 'tUSD', reserveA: 120, reserveB: 404733, aprSimPct: 8.6, isStableFx: false, myLpShares: 2.4 },
  { id: 'pool-oco-tusd', tokenA: 'OCO', tokenB: 'tUSD', reserveA: 1500000, reserveB: 221850, aprSimPct: 11.2, isStableFx: false, myLpShares: 80 },
];

export const SEED_DEX_ORDERS: DexOrder[] = [
  { id: 'ORD-L1', kind: 'Limit', fromAsset: 'tUSD', toAsset: 'tETH', amountIn: 500, targetPrice: 3250, status: 'Open' },
  { id: 'ORD-D1', kind: 'DCA', fromAsset: 'tUSD', toAsset: 'tBTC', amountIn: 100, targetPrice: 97600, status: 'Open' },
];

export const SEED_MARKETS: MarketListing[] = [
  { symbol: 'tUSD', name: 'Test USD Stablecoin', priceUsd: 1.0, change24hPct: 0.01, volume24hUsd: 4820000, marketCapUsd: 62000000, verified: true, isNew: false, sparkline: [1.0, 0.999, 1.001, 1.0, 1.0, 1.001, 1.0], about: '1:1 USD test settlement stablecoin (no real value).' },
  { symbol: 'tINR', name: 'Mock INR Stablecoin', priceUsd: 0.01183, change24hPct: 0.04, volume24hUsd: 2940000, marketCapUsd: 28000000, verified: true, isNew: false, sparkline: [0.0118, 0.01181, 0.01182, 0.0118, 0.01183, 0.01182, 0.01183], about: 'Mock Rupee unit used for India remittance and merchant checkout previews.' },
  { symbol: 'tAED', name: 'Mock AED Stablecoin', priceUsd: 0.2723, change24hPct: 0.02, volume24hUsd: 1450000, marketCapUsd: 19200000, verified: true, isNew: false, sparkline: [0.272, 0.2721, 0.2722, 0.2722, 0.2723, 0.2722, 0.2723], about: 'Mock UAE Dirham stablecoin for GCC-India corridor demos.' },
  { symbol: 'tETH', name: 'Test Ether', priceUsd: 3372.78, change24hPct: 2.34, volume24hUsd: 19400000, marketCapUsd: 405000000, verified: true, isNew: false, sparkline: [3210, 3255, 3240, 3295, 3320, 3350, 3372.78], about: 'Simulated Ether asset for Base Sepolia pool & fee experiments.' },
  { symbol: 'tBTC', name: 'Test Bitcoin', priceUsd: 97633.14, change24hPct: 1.85, volume24hUsd: 24100000, marketCapUsd: 920000000, verified: true, isNew: false, sparkline: [94200, 95100, 94900, 96050, 96800, 97120, 97633.14], about: 'Simulated wrapped Bitcoin asset on testnet.' },
  { symbol: 'OCO', name: 'OnChainOne Token (Test)', priceUsd: 0.1479, change24hPct: 4.12, volume24hUsd: 640000, marketCapUsd: 14790000, verified: true, isNew: true, sparkline: [0.132, 0.136, 0.139, 0.141, 0.143, 0.146, 0.1479], about: 'Test-only utility token for fee discounts, arbitrator staking, and governance. Zero value.' },
];

export const SEED_SYNTHETICS: SyntheticAsset[] = [
  { symbol: 'sNIFTY50', name: 'Synthetic Nifty 50 Index (Sim)', category: 'Synthetic ETF', priceUsd: 289.4, changePct: 0.84 },
  { symbol: 'sGOLD', name: 'Synthetic Gold 10g (Sim)', category: 'Commodity', priceUsd: 882.1, changePct: 0.42 },
  { symbol: 'sRELIANCE', name: 'Synthetic India Large Cap (Sim)', category: 'Synthetic Stock', priceUsd: 34.8, changePct: -0.31 },
  { symbol: 'sNASDAQ', name: 'Synthetic Tech 100 ETF (Sim)', category: 'Synthetic ETF', priceUsd: 518.6, changePct: 1.15 },
  { symbol: 'sBTC-IDX', name: 'Synthetic Bluechip Crypto Basket', category: 'Crypto Index', priceUsd: 142.3, changePct: 2.04 },
];

export const SEED_SYNTH_HOLDINGS: SyntheticHolding[] = [
  { symbol: 'sNIFTY50', units: 2.5, avgPriceUsd: 281.0 },
  { symbol: 'sGOLD', units: 1.0, avgPriceUsd: 865.0 },
];

export const SEED_SUPPLY_CHAIN_INVOICES: SupplyChainInvoice[] = [
  {
    id: 'SCF-701',
    exporterHandle: 'surat.textiles',
    buyerHandle: 'dubai.retail',
    financierHandle: 'pool.liquidity',
    faceValueTusd: 1200,
    discountPriceTusd: 1152,
    dueDate: '2027-01-15',
    status: 'Created',
    txHash: '0x7c18b53e9a41d602f370c8b4596a55d432c32f7b00e6a52f9c87d6e5f4a3b203',
  },
];

export const SEED_SAVINGS_CIRCLES: SavingsCircle[] = [
  {
    id: 'CIR-01',
    name: 'Indie Builders Monthly Pot (Sim)',
    contributionAmount: 2000,
    asset: 'tINR',
    members: ['aarav.onchain', 'ananya.design', 'kabir.solidity', 'meera.ops'],
    currentRound: 2,
    totalRounds: 4,
    potAmount: 8000,
    joined: true,
    myPaidThisRound: false,
  },
  {
    id: 'CIR-02',
    name: 'Testnet Founders tUSD Circle (Sim)',
    contributionAmount: 100,
    asset: 'tUSD',
    members: ['rohan.onchain', 'priya.onchain', 'vikram.dev'],
    currentRound: 1,
    totalRounds: 3,
    potAmount: 300,
    joined: false,
    myPaidThisRound: false,
  },
];

export const SEED_QUESTS: QuestItem[] = [
  { id: 'Q-1', title: 'Claim Daily Testnet Faucet', description: 'Top up your Money Account with test stablecoins & OCO.', points: 100, completed: false, targetRoute: 'faucet' },
  { id: 'Q-2', title: 'Send a Peer Payment by @Username', description: 'Send any test amount with Sponsored gas.', points: 150, completed: false, targetRoute: 'send-pay' },
  { id: 'Q-3', title: 'Buy Coffee Pack at Demo Merchant Store', description: 'Complete a merchant gateway checkout.', points: 200, completed: true, targetRoute: 'merchant' },
  { id: 'Q-4', title: 'Simulate Cross-Border Remittance', description: 'Trace any of 13 global corridors into India.', points: 200, completed: true, targetRoute: 'remittance' },
  { id: 'Q-5', title: 'Execute a DEX Split-Route Swap', description: 'Swap test assets using the aggregator preview.', points: 250, completed: false, targetRoute: 'dex' },
];

export interface CampaignTrack {
  id: string;
  title: string;
  badgeName: string;
  color: string;
  rewardPts: number;
  summary: string;
  steps: { label: string; route: RouteId }[];
}

export const CAMPAIGN_TRACKS: CampaignTrack[] = [
  {
    id: 'TRK-1',
    title: 'Track 1 · Smart Account & Payments Pioneer',
    badgeName: 'Genesis Smart Account Pioneer',
    color: '#4F46E5',
    rewardPts: 300,
    summary: 'Master passkey identity, test faucet funding, @username transfers, and savings vaults.',
    steps: [
      { label: 'Claim Test Faucet Tokens', route: 'faucet' },
      { label: 'Send @username Transfer', route: 'send-pay' },
      { label: 'Fund a Savings Vault', route: 'money-account' },
    ],
  },
  {
    id: 'TRK-2',
    title: 'Track 2 · Global Work, Escrow & Payroll Builder',
    badgeName: 'Genesis Escrow & Payroll Builder',
    color: '#0D9488',
    rewardPts: 400,
    summary: 'Protect work with milestone escrow, cast arbitrator OCO votes, and claim a per-second salary stream.',
    steps: [
      { label: 'Fund or Release Escrow Milestone', route: 'freelancer' },
      { label: 'Vote on Arbitrator Panel', route: 'freelancer' },
      { label: 'Claim Live Salary Stream', route: 'payroll' },
    ],
  },
  {
    id: 'TRK-3',
    title: 'Track 3 · Cross-Border FX & Merchant Explorer',
    badgeName: 'Genesis Remittance & Commerce Star',
    color: '#0891B2',
    rewardPts: 350,
    summary: 'Test global corridors into India, pay at Demo Merchant Store, and execute a DEX split-route swap.',
    steps: [
      { label: 'Buy at Demo Merchant Store', route: 'merchant' },
      { label: 'Compare & Send Remittance', route: 'remittance' },
      { label: 'Run DEX Split-Route Swap', route: 'dex' },
    ],
  },
  {
    id: 'TRK-4',
    title: 'Track 4 · Governance, Credit & Supply Chain Architect',
    badgeName: 'Genesis Protocol Architect',
    color: '#7C3AED',
    rewardPts: 450,
    summary: 'Stake OCO tokens, vote on OIPs, trace a 3-role supply chain invoice, and export VDA tax reports.',
    steps: [
      { label: 'Stake OCO & Vote OIP', route: 'oco-token' },
      { label: 'Run 3-Role Supply Invoice', route: 'supply-chain' },
      { label: 'Review VDA Tax Estimator', route: 'tax' },
    ],
  },
];

export const SEED_SOCIAL_FOLLOWS: SocialFollowTask[] = [
  {
    id: 'SOC-TW',
    platform: 'twitter',
    title: 'Follow OnChainOne on X (Twitter)',
    channelHandle: '@OnChainOne',
    url: 'https://x.com/OnChainOne',
    description: 'Stay updated on Base Sepolia testnet releases, community threads, and builder spotlights.',
    points: 100,
    userHandle: '',
    verified: false,
  },
  {
    id: 'SOC-TG',
    platform: 'telegram',
    title: 'Join OnChainOne Official Telegram',
    channelHandle: 't.me/OnChainOneOfficial',
    url: 'https://t.me/OnChainOneOfficial',
    description: 'Connect with testnet builders across all 14 regions, share bug reports, and join weekly calls.',
    points: 100,
    userHandle: '',
    verified: false,
  },
  {
    id: 'SOC-LI',
    platform: 'linkedin',
    title: 'Follow OnChainOne on LinkedIn',
    channelHandle: 'linkedin.com/company/onchainone',
    url: 'https://www.linkedin.com/company/onchainone',
    description: 'Follow institutional fintech rails research, payroll case studies, and compliance updates.',
    points: 100,
    userHandle: '',
    verified: false,
  },
];

export const SEED_SOCIAL_ENGAGEMENTS: SocialEngagementTask[] = [
  {
    id: 'ENG-LIKE',
    kind: 'like',
    title: 'Like Official Posts Regularly',
    description: 'Like official Twitter/X, LinkedIn, and Telegram announcements at least 3 times — keep going past 3x for bonus streak points.',
    minRequired: 3,
    count: 0,
    pointsPerAction: 30,
    milestoneBonusPts: 120,
    milestoneClaimed: false,
  },
  {
    id: 'ENG-REPOST',
    kind: 'repost',
    title: 'Repost / Share Official Updates',
    description: 'Repost or forward campaign announcements at least 3 times and continue sharing regularly to earn ongoing Season Points.',
    minRequired: 3,
    count: 0,
    pointsPerAction: 40,
    milestoneBonusPts: 150,
    milestoneClaimed: false,
  },
  {
    id: 'ENG-COMMENT',
    kind: 'comment',
    title: 'Comment with Feedback Regularly',
    description: 'Post thoughtful comments or testnet testing feedback at least 3 times and keep engaging on future threads.',
    minRequired: 3,
    count: 0,
    pointsPerAction: 50,
    milestoneBonusPts: 180,
    milestoneClaimed: false,
  },
];

export const SEED_SOCIAL_POSTS: SocialPostItem[] = [
  {
    id: 'POST-01',
    platform: 'twitter',
    title: 'Genesis Testnet Season 1 is Live Across 14 Global Regions',
    excerpt: 'Explore passkey-powered ERC-4337 Money Accounts, freelancer escrow, and 13 remittance corridors with zero real monetary value.',
    publishedAt: 'Today · Official Thread',
    url: 'https://x.com/OnChainOne',
    likedByMe: false,
    repostedByMe: false,
    commentedByMe: false,
  },
  {
    id: 'POST-02',
    platform: 'linkedin',
    title: 'Introducing Multi-Currency Payroll Streams & MSME Supply Chain Invoices',
    excerpt: 'See how freelancers, teams, and exporters simulate per-second salary streams and invoice discounting on Base Sepolia.',
    publishedAt: '2d ago · Company Update',
    url: 'https://www.linkedin.com/company/onchainone',
    likedByMe: false,
    repostedByMe: false,
    commentedByMe: false,
  },
  {
    id: 'POST-03',
    platform: 'telegram',
    title: 'Weekly Testnet Sprint: Community Feedback & Faucet Drop',
    excerpt: 'Claim your daily test tokens, share your DEX swap route feedback in our Telegram group, and help test our latest features.',
    publishedAt: '3d ago · Community Pin',
    url: 'https://t.me/OnChainOneOfficial',
    likedByMe: false,
    repostedByMe: false,
    commentedByMe: false,
  },
  {
    id: 'POST-04',
    platform: 'twitter',
    title: 'Privacy-First Smart Accounts: Zero Seed Phrases, 2-of-N Guardians',
    excerpt: 'Learn how social recovery and strict allowlists protect testnet accounts without ever collecting private keys or IDs.',
    publishedAt: '5d ago · Security Spotlight',
    url: 'https://x.com/OnChainOne',
    likedByMe: false,
    repostedByMe: false,
    commentedByMe: false,
  },
];

export const SEED_PROPOSALS: GovernanceProposal[] = [
  {
    id: 'OIP-01',
    title: 'Reduce tAED / tINR Remittance Pool Swap Fee from 12 bps to 8 bps',
    summary: 'Lowers simulated corridor FX spread for GCC-to-India testnet transfers.',
    votesFor: 142500,
    votesAgainst: 18400,
  },
  {
    id: 'OIP-02',
    title: 'Require 500 OCO Minimum Stake for Freelancer Dispute Arbitrators',
    summary: 'Aligns arbitrator incentives with honest dispute resolution rulings.',
    votesFor: 118900,
    votesAgainst: 22100,
  },
];

export const TRANSPARENCY_SERIES = [
  { day: 'Dec 09', rawUsers: 1820, verifiedUsers: 1340, txCount: 4120, volumeInrCr: 1.4 },
  { day: 'Dec 10', rawUsers: 2040, verifiedUsers: 1520, txCount: 4890, volumeInrCr: 1.7 },
  { day: 'Dec 11', rawUsers: 2210, verifiedUsers: 1690, txCount: 5340, volumeInrCr: 1.9 },
  { day: 'Dec 12', rawUsers: 2490, verifiedUsers: 1910, txCount: 6120, volumeInrCr: 2.3 },
  { day: 'Dec 13', rawUsers: 2680, verifiedUsers: 2110, txCount: 6840, volumeInrCr: 2.6 },
  { day: 'Dec 14', rawUsers: 2910, verifiedUsers: 2340, txCount: 7490, volumeInrCr: 2.9 },
  { day: 'Dec 15', rawUsers: 3140, verifiedUsers: 2560, txCount: 8120, volumeInrCr: 3.2 },
];

export const LEARN_GUIDES = [
  {
    id: 'guide-1',
    title: 'Guide 01 · Non-Custodial Smart Accounts (No Seed Phrase)',
    category: 'Identity & Safety',
    route: 'onboarding' as RouteId,
    summary: 'Your device Passkey signs ERC-4337 UserOperations while 2-of-N Social Recovery Guardians protect recovery—zero 12-word seed phrases ever exist.',
    steps: [
      'Open Identity & Passkey and pick any unique @username handle.',
      'Select your home region across all 14 global regions—no restrictions apply.',
      'Toggle Device Passkey and Peer Vouch checks to push your Human Score above 80.',
    ],
  },
  {
    id: 'guide-2',
    title: 'Guide 02 · Daily Testnet Faucet & Sponsored Gas',
    category: 'Smart Accounts',
    route: 'faucet' as RouteId,
    summary: 'Paymasters cover Base Sepolia network fees in test mode so new users never get stuck needing native gas tokens before trying payments or swaps.',
    steps: [
      'Visit Daily Test Faucet and mint tUSD, tINR, tAED, tETH, tBTC, and OCO.',
      'Observe how every receipt displays "Gas: Sponsored (ERC-4337 Paymaster Sim)".',
      'Use Reset Demo Data in the sidebar footer anytime you want a clean slate.',
    ],
  },
  {
    id: 'guide-3',
    title: 'Guide 03 · Freelancer Milestone Escrow & Staked Arbitrators',
    category: 'Work & Escrow',
    route: 'freelancer' as RouteId,
    summary: 'Client funds lock inside a neutral smart contract rather than either wallet. Partial 50% releases and OCO-staked jury voting protect both sides.',
    steps: [
      'Create a 2-milestone contract for @ananya.design and click Fund Escrow.',
      'Mark the milestone Delivered, then test Partial 50% or Release 100% payouts.',
      'Open a dispute, stake OCO on the left panel, and cast Arbitrator Votes until resolved.',
    ],
  },
  {
    id: 'guide-4',
    title: 'Guide 04 · 13 Global Remittance Corridors into India',
    category: 'Cross-Border FX',
    route: 'remittance' as RouteId,
    summary: 'Compare simulated corridor fees and speed across IND, UAE, USA, EU, UK, Singapore, Malaysia, Japan, South Korea, HK, Australia, NZ, Canada & LATAM.',
    steps: [
      'Pick any outbound corridor card and inspect the interactive provider BarChart.',
      'Review Step 1 → Step 2 → Step 3 (On-Ramp → On-Chain Transit → INR Off-Ramp Sim).',
      'Verify delivery inside the Recipient Payout Tracker and Block Explorer.',
    ],
  },
  {
    id: 'guide-5',
    title: 'Guide 05 · Payroll Splits, Live Streams & Business Treasury',
    category: 'Teams & Ops',
    route: 'payroll' as RouteId,
    summary: 'Watch per-second salary streams tick live, approve multi-sig payroll batches, and export accounting CSVs from Business Treasury.',
    steps: [
      'Open Payroll & Streams and claim vested seconds from an active contributor stream.',
      'Sign the pending Multi-Sig payroll batch to hit 2/2 quorum execution.',
      'Export roster CSVs or open Business Treasury to inspect risk-labeled yield tiers.',
    ],
  },
  {
    id: 'guide-6',
    title: 'Guide 06 · Merchant Gateway, Storefront & Webhooks',
    category: 'Commerce',
    route: 'merchant' as RouteId,
    summary: 'Complete real-time simulated purchases at Demo Merchant Store, inspect webhook 200 OK logs, issue escrow refunds, and cycle subscription dunning.',
    steps: [
      'Click "Buy with OnChainOne" on Artisan Espresso Roast or Filter Coffee.',
      'Check the Webhook Delivery Log and test "Refund Escrow" on a settled order.',
      'Copy the embeddable <onchainone-checkout> snippet for your storefront.',
    ],
  },
  {
    id: 'guide-7',
    title: 'Guide 07 · DEX Split-Router, FX Pools & Order Book',
    category: 'DEX & Markets',
    route: 'dex' as RouteId,
    summary: 'Trade across StableFX and AMM pools with OCO staking fee discounts, inspect 70/30 aggregator routing, and place Limit or DCA orders.',
    steps: [
      'Enter any pay amount on DEX & FX Pools and check the 70/30 Split-Route preview.',
      'Stake 500+ OCO on the OCO Token page to activate automatic bps fee discounts.',
      'Add LP shares inside Stablecoin FX Pools or place a Limit/DCA order.',
    ],
  },
  {
    id: 'guide-8',
    title: 'Guide 08 · India VDA Tax Estimator & Supply Chain Finance',
    category: 'Compliance & Finance',
    route: 'tax' as RouteId,
    summary: 'Understand how 30% VDA gains + 1% TDS reporting works on ledger activity (zero real tax on testnet) and trace 3-role export invoice financing.',
    steps: [
      'Open India VDA Tax Tool after running swaps or transfers to inspect estimated figures.',
      'Download the Accountant CSV report with per-tx 1% TDS estimates.',
      'Visit Supply Chain Demo and switch Exporter → Financier → Buyer to settle an invoice.',
    ],
  },
];
