export const APP_NAME = 'OnChainOne';

export const APP_TAGLINE =
  'TESTNET-ONLY, non-custodial on-chain financial super-app built in India for global users. Nothing has real value.';

export const TESTNET_BANNER_TEXT = 'TESTNET: test funds only, no real value.';

export const CHAIN_CONFIG = {
  targetNetworkName: 'Base Sepolia (Simulated)',
  chainId: 84532,
  gasLabel: 'Sponsored (ERC-4337 Paymaster Sim)',
  blockTimeSeconds: 2,
  adapterMode: 'In-Browser Simulated Ledger (Zustand + localStorage)',
} as const;

export type AssetSymbol = 'tUSD' | 'tINR' | 'tAED' | 'tETH' | 'tBTC' | 'OCO';

export type RegionCode =
  | 'IND'
  | 'EU'
  | 'UAE'
  | 'UK'
  | 'MALAY'
  | 'JAP'
  | 'SKOREA'
  | 'HK'
  | 'AUS'
  | 'NZ'
  | 'SINGAPORE'
  | 'USA'
  | 'CANADA'
  | 'LATAM';

export type LanguageCode = 'en';

export type FeatureStatus = 'Available' | 'Simulated';

export interface RegionMeta {
  code: RegionCode;
  label: string;
  shortLabel: string;
  currency: string;
  corridorHint: string;
}

export const REGION_LIST: RegionMeta[] = [
  { code: 'IND', label: 'India (IND)', shortLabel: 'IND', currency: 'INR (₹)', corridorHint: 'UPI option + VDA Tax Estimator' },
  { code: 'EU', label: 'European Union (EU)', shortLabel: 'EU', currency: 'EUR (€)', corridorHint: 'SEPA / Eurozone corridor sim' },
  { code: 'UAE', label: 'United Arab Emirates (UAE)', shortLabel: 'UAE', currency: 'AED (د.إ)', corridorHint: 'tAED ↔ tINR instant corridor' },
  { code: 'UK', label: 'United Kingdom (UK)', shortLabel: 'UK', currency: 'GBP (£)', corridorHint: 'Faster Payments corridor sim' },
  { code: 'MALAY', label: 'Malaysia (MALAY)', shortLabel: 'MALAY', currency: 'MYR (RM)', corridorHint: 'DuitNow / SEA corridor sim' },
  { code: 'JAP', label: 'Japan (JAP)', shortLabel: 'JAP', currency: 'JPY (¥)', corridorHint: 'East Asia corridor sim' },
  { code: 'SKOREA', label: 'South Korea (SKOREA)', shortLabel: 'SKOREA', currency: 'KRW (₩)', corridorHint: 'Won corridor sim' },
  { code: 'HK', label: 'Hong Kong (HK)', shortLabel: 'HK', currency: 'HKD ($)', corridorHint: 'FPS Asia hub corridor sim' },
  { code: 'AUS', label: 'Australia (AUS)', shortLabel: 'AUS', currency: 'AUD (A$)', corridorHint: 'PayID / APAC corridor sim' },
  { code: 'NZ', label: 'New Zealand (NZ)', shortLabel: 'NZ', currency: 'NZD (NZ$)', corridorHint: 'NZD → INR corridor sim' },
  { code: 'SINGAPORE', label: 'Singapore (SG)', shortLabel: 'SG', currency: 'SGD (S$)', corridorHint: 'PayNow corridor sim' },
  { code: 'USA', label: 'United States (USA)', shortLabel: 'USA', currency: 'USD ($)', corridorHint: 'ACH / tUSD native corridor' },
  { code: 'CANADA', label: 'Canada (CAN)', shortLabel: 'CAN', currency: 'CAD (C$)', corridorHint: 'Interac / CAD corridor sim' },
  { code: 'LATAM', label: 'Latin America (LATAM)', shortLabel: 'LATAM', currency: 'BRL / MXN', corridorHint: 'PIX / SPEI corridor sim' },
];

export function normalizeRegionCode(raw: string | undefined): RegionCode {
  if (!raw) return 'IND';
  const upper = raw.toUpperCase();
  if (upper === 'INDIA') return 'IND';
  const match = REGION_LIST.find((r) => r.code === upper);
  return match ? match.code : 'IND';
}

export interface AssetMeta {
  symbol: AssetSymbol;
  name: string;
  unitLabel: string;
  inrRate: number;
  usdRate: number;
  isStablecoin: boolean;
  contractAddress: string;
  decimals: number;
  color: string;
  description: string;
}

export const ASSETS: Record<AssetSymbol, AssetMeta> = {
  tUSD: {
    symbol: 'tUSD',
    name: 'Test USD Stablecoin',
    unitLabel: 'tUSD',
    inrRate: 84.5,
    usdRate: 1.0,
    isStablecoin: true,
    contractAddress: '0x1100000000000000000000000000000000000001',
    decimals: 6,
    color: '#4F46E5',
    description: 'Simulated 1:1 USD test stablecoin for payments, escrow, payroll, and FX.',
  },
  tINR: {
    symbol: 'tINR',
    name: 'Mock INR Stablecoin',
    unitLabel: 'tINR',
    inrRate: 1.0,
    usdRate: 1 / 84.5,
    isStablecoin: true,
    contractAddress: '0x1100000000000000000000000000000000000002',
    decimals: 6,
    color: '#0D9488',
    description: 'Simulated Rupee-pegged test token used in remittance & domestic checkout previews.',
  },
  tAED: {
    symbol: 'tAED',
    name: 'Mock AED Stablecoin',
    unitLabel: 'tAED',
    inrRate: 23.0,
    usdRate: 1 / 3.6725,
    isStablecoin: true,
    contractAddress: '0x1100000000000000000000000000000000000003',
    decimals: 6,
    color: '#0891B2',
    description: 'Simulated Dirham-pegged test token for UAE ↔ India remittance corridor demos.',
  },
  tETH: {
    symbol: 'tETH',
    name: 'Test Ether',
    unitLabel: 'tETH',
    inrRate: 285000,
    usdRate: 3372.78,
    isStablecoin: false,
    contractAddress: '0x1100000000000000000000000000000000000004',
    decimals: 18,
    color: '#7C3AED',
    description: 'Simulated Ether asset for DEX pools, portfolio tracking, and paper trading.',
  },
  tBTC: {
    symbol: 'tBTC',
    name: 'Test Bitcoin',
    unitLabel: 'tBTC',
    inrRate: 8250000,
    usdRate: 97633.14,
    isStablecoin: false,
    contractAddress: '0x1100000000000000000000000000000000000005',
    decimals: 8,
    color: '#F59E0B',
    description: 'Simulated Bitcoin asset on testnet for swap pools and market explorer.',
  },
  OCO: {
    symbol: 'OCO',
    name: 'OnChainOne Test Token',
    unitLabel: 'OCO',
    inrRate: 12.5,
    usdRate: 0.1479,
    isStablecoin: false,
    contractAddress: '0x1100000000000000000000000000000000000006',
    decimals: 18,
    color: '#10B981',
    description: 'Test-only utility token for fee discounts, arbitrator staking, and governance.',
  },
};

export const ASSET_LIST: AssetMeta[] = Object.values(ASSETS);

export const CORE_CONTRACTS = [
  { layer: '1. Smart Account', name: 'OnChainOneAccount (ERC-4337)', address: '0x4337000000000000000000000000000000000101', standard: 'OpenZeppelin ERC4337 + SocialRecovery' },
  { layer: '2. Identity Registry', name: 'UsernameAndAttestationRegistry', address: '0x4337000000000000000000000000000000000202', standard: 'EAS-compatible Attestation + Handle Map' },
  { layer: '3. Test Assets & Vaults', name: 'TestStablecoinFactory & SavingsVault', address: '0x4337000000000000000000000000000000000303', standard: 'OpenZeppelin ERC20 + ERC4626 Vault' },
  { layer: '4. Escrow Engine', name: 'MilestoneEscrowAndArbitration', address: '0x4337000000000000000000000000000000000404', standard: 'OpenZeppelin ReentrancyGuard + Staked Jury' },
  { layer: '5. Payment Router', name: 'PaymentRouterAndStreams', address: '0x4337000000000000000000000000000000000505', standard: 'Push/Pull Splits + Linear Stream Vesting' },
  { layer: '6. Swap Pools', name: 'OnChainOneAMMAndFXRouter', address: '0x4337000000000000000000000000000000000606', standard: 'Constant-Product + StableSwap Curve' },
  { layer: '7. Synthetic Assets', name: 'PaperTradingSynthEngine', address: '0x4337000000000000000000000000000000000707', standard: 'Simulated Price-Feed Indexer (No Value)' },
  { layer: '8. Indexer / Data', name: 'OnChainOneSubgraphMock', address: '0x4337000000000000000000000000000000000808', standard: 'In-Browser Event & Receipt Indexer' },
] as const;

export interface RegionRule {
  fiatOnRamp: FeatureStatus;
  remittanceOffRamp: FeatureStatus;
  dexSwap: FeatureStatus;
  savingsCircles: FeatureStatus;
  paperTrading: FeatureStatus;
  complianceNote: string;
}

export const DEFAULT_REGION_RULES: Record<RegionCode, RegionRule> = Object.fromEntries(
  REGION_LIST.map((r) => [
    r.code,
    {
      fiatOnRamp: 'Simulated' as FeatureStatus,
      remittanceOffRamp: 'Simulated' as FeatureStatus,
      dexSwap: 'Available' as FeatureStatus,
      savingsCircles: 'Simulated' as FeatureStatus,
      paperTrading: 'Available' as FeatureStatus,
      complianceNote: `${r.label} has unrestricted testnet access across all 22 modules. Fiat ${r.currency} edge ramps (${r.corridorHint}) operate as simulated flows and connect through licensed regional partners in production.`,
    },
  ])
) as Record<RegionCode, RegionRule>;

export function toInr(symbol: AssetSymbol, amount: number): number {
  return amount * ASSETS[symbol].inrRate;
}

export function formatInr(amountInr: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: amountInr >= 1000 ? 0 : 2,
  }).format(amountInr);
}
