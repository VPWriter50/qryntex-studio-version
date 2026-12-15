export type PillarId =
  | 'pay-money'
  | 'work-ops'
  | 'markets-credit'
  | 'trust-intel'
  | 'ecosystem';

export type ModuleId =
  // Pillar 1: Pay & Money (6)
  | 'qr-p2p-pay'
  | 'merchant-checkout'
  | 'global-remittance'
  | 'multi-currency-wallets'
  | 'programmable-subscriptions'
  | 'split-bills'
  // Pillar 2: Work & Ops (5)
  | 'global-payroll'
  | 'freelance-escrow'
  | 'invoice-financing'
  | 'supply-chain-tracker'
  | 'smb-treasury'
  // Pillar 3: Markets & Credit (5)
  | 'spot-dex'
  | 'paper-trading-sandbox'
  | 'copy-trading-vaults'
  | 'risk-yield-vaults'
  | 'p2p-credit-lending'
  // Pillar 4: Trust & Intel (2)
  | 'token-rating-hub'
  | 'proof-of-reserve'
  // Pillar 5: Ecosystem (2)
  | 'loyalty-cashback'
  | 'savings-circles';

export interface ModuleDefinition {
  id: ModuleId;
  pillarId: PillarId;
  label: string;
  shortDesc: string;
  isSandbox?: boolean;
}

export interface PillarDefinition {
  id: PillarId;
  number: string;
  label: string;
  modules: ModuleDefinition[];
}

export interface ReserveCustodian {
  id: string;
  custodian: string;
  assetClass: string;
  auditFirm: string;
  heldUsd: number;
  liabilitiesUsd: number;
  chainOrLocation: string;
  lastVerified: string;
  proofHash: string;
}

export interface RemittanceQuote {
  provider: string;
  isMeridian: boolean;
  fxMarkupBps: number;
  flatFeeUsd: number;
  eta: string;
  rail: string;
}

export interface CurrencyWallet {
  code: string;
  symbol: string;
  name: string;
  tokenTicker: string;
  balance: number;
  usdRate: number;
  ibanOrAddress: string;
  apy: number;
}

export interface SubscriptionMandate {
  id: string;
  vendor: string;
  plan: string;
  amountUsd: number;
  cadence: 'Monthly' | 'Weekly' | 'Per-Second Stream';
  asset: string;
  nextCharge: string;
  capUsd: number;
  status: 'Active' | 'Paused';
}

export interface SplitBillGroup {
  id: string;
  title: string;
  totalUsd: number;
  participants: { name: string; handle: string; shareUsd: number; settled: boolean }[];
  createdAt: string;
}

export interface PayrollWorker {
  id: string;
  name: string;
  country: string;
  role: string;
  rail: string;
  asset: string;
  grossUsd: number;
  taxWithheldUsd: number;
  netUsd: number;
  status: 'Ready' | 'Paid';
}

export interface EscrowContract {
  id: string;
  projectTitle: string;
  client: string;
  contractor: string;
  amountUsd: number;
  asset: string;
  milestone: string;
  status: 'Funded' | 'In Review' | 'Disputed' | 'Released';
  juryVotesForClient: number;
  juryVotesForContractor: number;
  juryRequired: number;
}

export interface TokenizedInvoice {
  id: string;
  issuer: string;
  debtor: string;
  faceValueUsd: number;
  advanceRatePct: number;
  discountApyPct: number;
  dueDate: string;
  rating: 'A+' | 'A' | 'BBB+';
  status: 'Available' | 'Financed' | 'Settled';
}

export interface SupplyChainShipment {
  id: string;
  title: string;
  origin: string;
  destination: string;
  escrowValueUsd: number;
  carrier: string;
  currentStep: number; // 0..3
  checkpoints: { label: string; timestamp: string; verified: boolean }[];
}

export interface CopyVault {
  id: string;
  manager: string;
  strategyName: string;
  roi90dPct: number;
  sharpe: number;
  maxDrawdownPct: number;
  aumUsd: number;
  myAllocationUsd: number;
  riskTier: 'Conservative' | 'Balanced' | 'Aggressive';
}

export interface YieldVault {
  id: string;
  name: string;
  protocol: string;
  underlying: string;
  apyPct: number;
  tvlUsd: number;
  myDepositUsd: number;
  riskGrade: 'Tier A · Sovereign' | 'Tier B · Delta-Neutral' | 'Tier C · Leveraged LP';
  lockup: string;
}

export interface CreditPool {
  id: string;
  borrower: string;
  sector: string;
  creditScore: number;
  aprPct: number;
  poolSizeUsd: number;
  fundedPct: number;
  collateralRatioPct: number;
  termDays: number;
}

export interface TokenAuditItem {
  symbol: string;
  name: string;
  contract: string;
  chain: string;
  safetyScore: number;
  rugRisk: 'Low Risk' | 'Moderate' | 'High Risk';
  liquidityLockedPct: number;
  top10HolderPct: number;
  mintRenounced: boolean;
  auditBy: string;
}

export interface SavingsCircle {
  id: string;
  name: string;
  membersCount: number;
  contributionUsd: number;
  cadence: string;
  currentRound: number;
  totalRounds: number;
  potUsd: number;
  nextPayoutRecipient: string;
  joined: boolean;
}
