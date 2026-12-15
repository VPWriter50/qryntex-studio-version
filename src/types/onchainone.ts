import { AssetSymbol, LanguageCode, RegionCode } from '../lib/config';

export type RouteId =
  | 'onboarding'
  | 'home'
  | 'send-pay'
  | 'faucet'
  | 'freelancer'
  | 'payroll'
  | 'merchant'
  | 'remittance'
  | 'dex'
  | 'markets'
  | 'paper-trading'
  | 'treasury'
  | 'supply-chain'
  | 'reputation'
  | 'savings-circles'
  | 'tax'
  | 'quests'
  | 'transparency'
  | 'oco-token'
  | 'explorer'
  | 'learn'
  | 'settings'
  | 'admin'
  | 'terms'
  | 'privacy'
  | 'risk';

export interface LedgerTx {
  id: string;
  txHash: string;
  blockNumber: number;
  timestamp: string;
  type:
    | 'Faucet'
    | 'Transfer'
    | 'Payment Link'
    | 'Vault Deposit'
    | 'Escrow Fund'
    | 'Escrow Release'
    | 'Payroll'
    | 'Stream Claim'
    | 'Merchant Checkout'
    | 'Remittance'
    | 'DEX Swap'
    | 'Liquidity'
    | 'Supply Chain'
    | 'Circle Contribution'
    | 'OCO Stake'
    | 'Governance Vote';
  title: string;
  plainReceipt: string;
  from: string;
  to: string;
  asset: AssetSymbol;
  amount: number;
  inrEquivalent: number;
  gasLabel: string;
  status: 'Confirmed' | 'Pending';
  contractAddress: string;
}

export interface BlockRecord {
  number: number;
  hash: string;
  timestamp: string;
  txCount: number;
  gasUsed: string;
}

export interface PaymentLink {
  id: string;
  title: string;
  amount: number;
  asset: AssetSymbol;
  recipientHandle: string;
  status: 'Active' | 'Paid';
  createdAt: string;
}

export interface ScheduledPayment {
  id: string;
  toHandle: string;
  amount: number;
  asset: AssetSymbol;
  cadence: 'Weekly' | 'Monthly';
  nextRun: string;
  active: boolean;
}

export interface SavingsVault {
  id: string;
  name: string;
  asset: AssetSymbol;
  balance: number;
  goalAmount: number;
  simApyPct: number;
  roundUpEnabled: boolean;
}

export interface SubAccount {
  id: string;
  name: string;
  role: 'Family' | 'Business';
  allowanceAsset: AssetSymbol;
  balance: number;
  approvalThreshold: number;
  pendingApprovalAmount?: number;
  pendingReason?: string;
}

export interface Guardian {
  id: string;
  name: string;
  handle: string;
  verified: boolean;
}

export interface EscrowMilestone {
  id: string;
  title: string;
  amount: number;
  status: 'Pending Fund' | 'Funded' | 'Delivered' | 'Approved' | 'Released' | 'Disputed';
  deliverableNote?: string;
}

export interface FreelancerJob {
  id: string;
  title: string;
  clientHandle: string;
  freelancerHandle: string;
  asset: AssetSymbol;
  budget: number;
  proposalNote: string;
  milestones: EscrowMilestone[];
  dispute?: {
    reason: string;
    ruling?: string;
    votesForClient: number;
    votesForFreelancer: number;
    resolved: boolean;
  };
  ratingGiven?: number;
}

export interface TeamMember {
  id: string;
  name: string;
  handle: string;
  role: string;
  splitPct: number;
  monthlySalary: number;
  asset: AssetSymbol;
}

export interface SalaryStream {
  id: string;
  recipientHandle: string;
  recipientName: string;
  asset: AssetSymbol;
  totalAmount: number;
  perSecondRate: number;
  startedAtMs: number;
  claimedAmount: number;
  active: boolean;
}

export interface PayrollApproval {
  id: string;
  title: string;
  totalAmount: number;
  asset: AssetSymbol;
  approvals: number;
  requiredApprovals: number;
  executed: boolean;
}

export interface MerchantProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  asset: AssetSymbol;
  category: string;
}

export interface MerchantOrder {
  id: string;
  productName: string;
  buyerHandle: string;
  amount: number;
  asset: AssetSymbol;
  status: 'Settled' | 'Refunded';
  txHash: string;
  timestamp: string;
}

export interface WebhookLog {
  id: string;
  event: 'checkout.completed' | 'subscription.dunning' | 'escrow.refunded';
  endpoint: string;
  statusCode: number;
  timestamp: string;
}

export interface MerchantSubscription {
  id: string;
  customerHandle: string;
  planName: string;
  amount: number;
  asset: AssetSymbol;
  status: 'Active' | 'Past Due' | 'Dunning';
}

export interface RemittanceTransfer {
  id: string;
  corridor: string;
  senderCountry: string;
  recipientHandle: string;
  sendAmount: number;
  sendAsset: AssetSymbol;
  receiveInr: number;
  feeSavedInr: number;
  stage: 'On-Ramp (Sim)' | 'On-Chain Transit' | 'INR Off-Ramp (Sim)' | 'Delivered';
  txHash: string;
  createdAt: string;
}

export interface LiquidityPool {
  id: string;
  tokenA: AssetSymbol;
  tokenB: AssetSymbol;
  reserveA: number;
  reserveB: number;
  aprSimPct: number;
  isStableFx: boolean;
  myLpShares: number;
}

export interface DexOrder {
  id: string;
  kind: 'Limit' | 'DCA';
  fromAsset: AssetSymbol;
  toAsset: AssetSymbol;
  amountIn: number;
  targetPrice: number;
  status: 'Open' | 'Filled';
}

export interface MarketListing {
  symbol: string;
  name: string;
  priceUsd: number;
  change24hPct: number;
  volume24hUsd: number;
  marketCapUsd: number;
  verified: boolean;
  isNew: boolean;
  sparkline: number[];
  about: string;
}

export interface SyntheticAsset {
  symbol: string;
  name: string;
  category: 'Synthetic Stock' | 'Synthetic ETF' | 'Commodity' | 'Crypto Index';
  priceUsd: number;
  changePct: number;
}

export interface SyntheticHolding {
  symbol: string;
  units: number;
  avgPriceUsd: number;
}

export interface SupplyChainInvoice {
  id: string;
  exporterHandle: string;
  buyerHandle: string;
  financierHandle: string;
  faceValueTusd: number;
  discountPriceTusd: number;
  dueDate: string;
  status: 'Created' | 'Funded by Financier' | 'Settled by Buyer';
  txHash: string;
}

export interface SavingsCircle {
  id: string;
  name: string;
  contributionAmount: number;
  asset: AssetSymbol;
  members: string[];
  currentRound: number;
  totalRounds: number;
  potAmount: number;
  joined: boolean;
  myPaidThisRound: boolean;
}

export interface QuestItem {
  id: string;
  title: string;
  description: string;
  points: number;
  completed: boolean;
  targetRoute: RouteId;
}

export interface GovernanceProposal {
  id: string;
  title: string;
  summary: string;
  votesFor: number;
  votesAgainst: number;
  userVoted?: 'For' | 'Against';
}

export interface UserIdentity {
  onboarded: boolean;
  contact: string;
  username: string;
  smartAccountAddress: string;
  passkeyLabel: string;
  humanScore: number;
  testConsentAccepted: boolean;
  language: LanguageCode;
  region: RegionCode;
  badges: string[];
}
