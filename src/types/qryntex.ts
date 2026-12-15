export type DivisionId =
  | 'landing'
  | 'dashboard'
  | 'payments'
  | 'business'
  | 'markets'
  | 'identity-trust'
  | 'intelligence'
  | 'community';

export type CapabilityStatus =
  | 'LIVE'
  | 'TESTNET'
  | 'READ ONLY'
  | 'SIMULATION'
  | 'LOCAL'
  | 'RESEARCH'
  | 'PLANNED';

export type NetworkEnv = 'base-sepolia' | 'base-mainnet';

export type PaymentsSubView = 'overview' | 'qr-p2p' | 'remittance-sim' | 'escrow-recurring';
export type BusinessSubView = 'overview' | 'dealflow' | 'procurement-invoices';
export type MarketsSubView = 'overview' | 'explorer-detail' | 'portfolio' | 'defi-explorer';
export type IdentitySubView =
  | 'overview'
  | 'permissions'
  | 'security'
  | 'trust-disclaimers'
  | 'privacy'
  | 'user-guide';
export type IntelligenceSubView =
  | 'dashboard'
  | 'diligence'
  | 'evidence-graph'
  | 'research'
  | 'data-quality'
  | 'testnet-lab';
export type CommunitySubView = 'overview';

export interface SubNavItem {
  id: string;
  label: string;
  capability: CapabilityStatus;
  contextLabel: string;
}

export interface ContextualGuide {
  id: string;
  title: string;
  capability: CapabilityStatus;
  networkOrStorage: string;
  whatIsIt: string;
  whyItExists: string;
  whenToUse: string;
  whoIsItFor: string;
  beforeStarting: string[];
  whatToEnter: string;
  fieldDefinitions: { field: string; meaning: string }[];
  actionOutcomes: { action: string; outcome: string }[];
  afterCompletion: string;
  whatCanGoWrong: string[];
  whatItDoesNotDo: string[];
  whatToDoNext: { label: string; division: DivisionId; subView?: string };
}

export interface PreflightRequest {
  title: string;
  capability: CapabilityStatus;
  networkLabel: string;
  summary: string;
  parameters: { label: string; value: string }[];
  estimatedCost: string;
  warnings: string[];
  confirmLabel: string;
  onConfirm: () => void;
}

export interface PaymentWorkflowRecord {
  id: string;
  type: 'QR Request' | 'P2P Transfer' | 'Checkout Preview' | 'Remittance Sim' | 'Milestone Escrow' | 'Recurring Obligation' | 'Split Bill' | 'DEX Experiment';
  counterparty: string;
  amountLabel: string;
  asset: string;
  capability: CapabilityStatus;
  networkOrStorage: string;
  status: 'Simulated' | 'Testnet Confirmed' | 'Local Draft' | 'Awaiting Confirmation';
  timestamp: string;
  note: string;
}

export type DealFlowStage =
  | 'Counterparty'
  | 'Work / RFQ'
  | 'Quotation'
  | 'Purchase Order'
  | 'Delivery'
  | 'Evidence'
  | 'Invoice'
  | 'Reconciliation';

export interface DealFlowRecord {
  id: string;
  title: string;
  counterparty: string;
  counterpartyAddress: string;
  stage: DealFlowStage;
  amountUsd: number;
  asset: string;
  rfqRef: string;
  quoteRef: string;
  poRef: string;
  deliveryRef: string;
  evidenceNote: string;
  invoiceRef: string;
  reconciled: boolean;
  updatedAt: string;
}

export interface MarketAssetRecord {
  symbol: string;
  name: string;
  category: 'L1 / L2' | 'Stablecoin' | 'DeFi' | 'RWA Research';
  priceUsd: number;
  change24hPct: number;
  marketCapUsd: number;
  liquidityBaseUsd: number;
  source: string;
  freshness: string;
  coverageNote: string;
  holdersTop10Pct: number;
  series7d: number[];
  issuerOrChainNote: string;
}

export interface WalletAllowanceRecord {
  id: string;
  spenderName: string;
  spenderContract: string;
  tokenSymbol: string;
  allowanceAmount: string;
  network: 'Base Sepolia' | 'Base Mainnet';
  riskLevel: 'Low' | 'Elevated' | 'High';
  riskReason: string;
  lastUpdated: string;
}

export interface EvidenceNode {
  id: string;
  label: string;
  type: 'Project' | 'Source' | 'Contract' | 'Capital' | 'Question';
  x: number;
  y: number;
  confidence: 'High' | 'Medium' | 'Disputed';
  observationKind: 'Source-Backed' | 'AI Synthesis' | 'Open Question';
  summary: string;
  sourceRef: string;
}

export interface EvidenceEdge {
  from: string;
  to: string;
  relation: string;
}

export interface ResearchBrief {
  id: string;
  title: string;
  projectOrTopic: string;
  confidence: 'High' | 'Moderate' | 'Needs Review';
  observations: string;
  openQuestions: string;
  updatedAt: string;
}

export interface LearningCampaign {
  id: string;
  title: string;
  divisionTarget: DivisionId;
  subViewTarget?: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate';
  description: string;
  simulatedPoints: number;
  completed: boolean;
}

export interface ConnectedJourney {
  id: string;
  title: string;
  summary: string;
  steps: { label: string; division: DivisionId; subView?: string }[];
}

export interface ActivityNotification {
  id: string;
  title: string;
  detail: string;
  capability: CapabilityStatus;
  timestamp: string;
}
