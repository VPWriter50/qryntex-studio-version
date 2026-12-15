export type NavSection =
  | 'overview'
  | 'treasury'
  | 'batch-payouts'
  | 'token-streams'
  | 'developer-apis'
  | 'audit-ledger';

export type NetworkMode = 'mainnet' | 'testnet';

export type TransactionStatus = 'Settled' | 'Pending' | 'Failed';

export type AssetSymbol = 'USDC' | 'USDT' | 'EURC' | 'ETH' | 'PYUSD';

export type SettlementRail =
  | 'Base'
  | 'Arbitrum'
  | 'Ethereum'
  | 'Solana'
  | 'Polygon'
  | 'Base Sepolia'
  | 'Sepolia'
  | 'Arbitrum Sepolia';

export interface CashFlowPoint {
  date: string;
  inflow: number;
  outflow: number;
  net: number;
}

export interface TransactionRecord {
  id: string;
  vendorName: string;
  vendorCategory: string;
  walletAddress: string;
  rail: SettlementRail;
  asset: AssetSymbol;
  amountUsd: number;
  assetAmount: number;
  direction: 'outbound' | 'inbound';
  status: TransactionStatus;
  timestamp: string;
  txHash: string;
  feeUsd: number;
  settlementTime: string;
  memo: string;
}

export interface MultiSigSigner {
  name: string;
  role: string;
  address: string;
  signed: boolean;
  signedAt?: string;
}

export interface MultiSigProposal {
  id: string;
  title: string;
  recipientName: string;
  recipientAddress: string;
  amountUsd: number;
  asset: AssetSymbol;
  rail: SettlementRail;
  approvalsCurrent: number;
  approvalsRequired: number;
  expiresIn: string;
  initiatedBy: string;
  riskNote: string;
  signers: MultiSigSigner[];
}

export interface VaultWallet {
  id: string;
  name: string;
  custodyType: 'MPC Quorum' | 'Cold Storage' | 'Hot Settlement' | 'Protocol Treasury';
  rail: SettlementRail;
  address: string;
  balanceUsd: number;
  primaryAsset: AssetSymbol;
  assetBreakdown: { asset: AssetSymbol; amount: number; usdValue: number }[];
  policyThreshold: string;
  lastActivity: string;
}

export interface TokenStream {
  id: string;
  recipientName: string;
  recipientRole: string;
  walletAddress: string;
  rail: SettlementRail;
  asset: AssetSymbol;
  totalAllocated: number;
  streamedBase: number;
  ratePerSecond: number;
  rateMonthly: number;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Paused' | 'Completed';
}

export interface BatchRecipient {
  id: string;
  vendorName: string;
  walletAddress: string;
  asset: AssetSymbol;
  rail: SettlementRail;
  amountUsd: number;
  department: string;
}

export interface BatchRun {
  id: string;
  name: string;
  recipientsCount: number;
  totalUsd: number;
  asset: AssetSymbol;
  rail: SettlementRail;
  feeUsd: number;
  executedAt: string;
  status: TransactionStatus;
}

export interface ApiKeyItem {
  id: string;
  label: string;
  prefix: string;
  scope: 'Read & Write' | 'Read Only' | 'Treasury Signer';
  createdAt: string;
  lastUsed: string;
  requests24h: number;
  active: boolean;
}

export interface WebhookEndpoint {
  id: string;
  url: string;
  events: string[];
  successRate: number;
  lastDelivery: string;
  status: 'Operational' | 'Degraded';
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: string;
  action: string;
  resource: string;
  network: NetworkMode;
  ipAddress: string;
  verificationHash: string;
  severity: 'Standard' | 'Policy' | 'Critical';
}

export interface NetworkDataset {
  unifiedBalance: number;
  unifiedBalanceDelta: string;
  netFlow30d: number;
  netFlowDelta: string;
  activeStreamsCount: number;
  activeStreamsRunRate: string;
  infraUptime: string;
  infraSubtext: string;
  cashFlowSeries: Record<'7D' | '30D' | '90D' | '1Y', CashFlowPoint[]>;
  transactions: TransactionRecord[];
  multiSigProposals: MultiSigProposal[];
  wallets: VaultWallet[];
  streams: TokenStream[];
  batchHistory: BatchRun[];
  apiKeys: ApiKeyItem[];
  webhooks: WebhookEndpoint[];
  auditLogs: AuditEntry[];
}
