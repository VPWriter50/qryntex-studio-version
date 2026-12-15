import { AssetSymbol, ASSETS, CHAIN_CONFIG, toInr } from '../config';
import { LedgerTx } from '../../types/onchainone';

/**
 * Simulated In-Browser Chain Adapter (/src/lib/chain/adapter.ts)
 * -----------------------------------------------------------------
 * Architecture rule: There is NO real blockchain in this build.
 * Every function returns realistic tx hashes, block numbers, and
 * "Sponsored" ERC-4337 gas receipts, with explicit TODO comments
 * showing exact wagmi / viem hooks for Base Sepolia integration.
 */

export interface ChainReceipt {
  tx: LedgerTx;
  blockNumber: number;
}

function randomHex(len: number): string {
  const chars = '0123456789abcdef';
  let out = '0x';
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

async function simulateRpcLatency(ms = 220): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

export interface CreateAccountParams {
  contact: string;
  username: string;
}

export async function createAccount(params: CreateAccountParams): Promise<{
  smartAccountAddress: string;
  txHash: string;
  blockNumber: number;
}> {
  // TODO (wagmi/viem -> Base Sepolia): Replace with ERC-4337 SmartAccountFactory.createAccount
  // via permissionless.js / viem SmartAccountClient using WebAuthn passkey signer & Paymaster.
  await simulateRpcLatency(280);
  const seed = Array.from(params.username)
    .map((c) => c.charCodeAt(0).toString(16))
    .join('')
    .padEnd(36, 'a7');
  return {
    smartAccountAddress: `0x${seed.slice(0, 40)}`,
    txHash: randomHex(64),
    blockNumber: 19482100 + Math.floor(Math.random() * 400),
  };
}

export async function getBalances(
  balances: Record<AssetSymbol, number>
): Promise<Record<AssetSymbol, number>> {
  // TODO (wagmi/viem -> Base Sepolia): Replace with multicall `useReadContracts` querying
  // ERC-20 `balanceOf(smartAccountAddress)` for tUSD, tINR, tAED, tETH, tBTC, and OCO.
  await simulateRpcLatency(90);
  return { ...balances };
}

export async function buildSimulatedTx(params: {
  type: LedgerTx['type'];
  title: string;
  plainReceipt: string;
  from: string;
  to: string;
  asset: AssetSymbol;
  amount: number;
  nextBlock: number;
  contractAddress: string;
}): Promise<ChainReceipt> {
  // TODO (wagmi/viem -> Base Sepolia): Replace with `smartAccountClient.sendUserOperation(...)`
  // sponsored by Pimlico/Coinbase Paymaster on Base Sepolia (chainId 84532) and wait for UserOp receipt.
  await simulateRpcLatency(240);
  return {
    blockNumber: params.nextBlock,
    tx: {
      id: `TX-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      txHash: randomHex(64),
      blockNumber: params.nextBlock,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
      type: params.type,
      title: params.title,
      plainReceipt: params.plainReceipt,
      from: params.from,
      to: params.to,
      asset: params.asset,
      amount: params.amount,
      inrEquivalent: toInr(params.asset, params.amount),
      gasLabel: CHAIN_CONFIG.gasLabel,
      status: 'Confirmed',
      contractAddress: params.contractAddress,
    },
  };
}

export async function transfer(params: {
  from: string;
  to: string;
  asset: AssetSymbol;
  amount: number;
  nextBlock: number;
  memo?: string;
}): Promise<ChainReceipt> {
  // TODO (wagmi/viem -> Base Sepolia): Call TestERC20.transfer(to, parseUnits(amount, decimals))
  // via ERC-4337 UserOperation on Base Sepolia.
  return buildSimulatedTx({
    type: 'Transfer',
    title: `Sent ${params.amount} ${params.asset} to ${params.to}`,
    plainReceipt:
      params.memo ||
      `Transferred ${params.amount} ${params.asset} cleanly to ${params.to} with Sponsored gas.`,
    from: params.from,
    to: params.to,
    asset: params.asset,
    amount: params.amount,
    nextBlock: params.nextBlock,
    contractAddress: ASSETS[params.asset].contractAddress,
  });
}

export async function claimFaucet(params: {
  to: string;
  nextBlock: number;
}): Promise<ChainReceipt> {
  // TODO (wagmi/viem -> Base Sepolia): Call TestFaucet.drip() contract on Base Sepolia.
  return buildSimulatedTx({
    type: 'Faucet',
    title: 'Claimed Daily Testnet Faucet Pack',
    plainReceipt:
      'Minted 500 tUSD, 25,000 tINR, 1,000 tAED, 0.25 tETH, 0.01 tBTC, and 500 OCO (zero real value).',
    from: 'Testnet Faucet Contract',
    to: params.to,
    asset: 'tUSD',
    amount: 500,
    nextBlock: params.nextBlock,
    contractAddress: '0x4337000000000000000000000000000000000303',
  });
}

export async function createEscrow(params: {
  from: string;
  title: string;
  asset: AssetSymbol;
  amount: number;
  nextBlock: number;
}): Promise<ChainReceipt> {
  // TODO (wagmi/viem -> Base Sepolia): Call MilestoneEscrow.createAndFund(...) on Base Sepolia.
  return buildSimulatedTx({
    type: 'Escrow Fund',
    title: `Funded Escrow: ${params.title}`,
    plainReceipt: `Locked ${params.amount} ${params.asset} in Milestone Escrow contract pending delivery.`,
    from: params.from,
    to: 'MilestoneEscrow Contract',
    asset: params.asset,
    amount: params.amount,
    nextBlock: params.nextBlock,
    contractAddress: '0x4337000000000000000000000000000000000404',
  });
}

export async function releaseMilestone(params: {
  recipient: string;
  title: string;
  asset: AssetSymbol;
  amount: number;
  nextBlock: number;
}): Promise<ChainReceipt> {
  // TODO (wagmi/viem -> Base Sepolia): Call MilestoneEscrow.releaseMilestone(jobId, milestoneIdx).
  return buildSimulatedTx({
    type: 'Escrow Release',
    title: `Released Milestone: ${params.title}`,
    plainReceipt: `Released ${params.amount} ${params.asset} from escrow to ${params.recipient}.`,
    from: 'MilestoneEscrow Contract',
    to: params.recipient,
    asset: params.asset,
    amount: params.amount,
    nextBlock: params.nextBlock,
    contractAddress: '0x4337000000000000000000000000000000000404',
  });
}

export async function openDispute(params: {
  initiator: string;
  jobTitle: string;
  nextBlock: number;
}): Promise<ChainReceipt> {
  // TODO (wagmi/viem -> Base Sepolia): Call MilestoneEscrow.openDispute(jobId, reasonHash).
  return buildSimulatedTx({
    type: 'Escrow Fund',
    title: `Opened Arbitrator Dispute: ${params.jobTitle}`,
    plainReceipt: 'Escrow milestone paused and routed to staked OCO arbitrator jury.',
    from: params.initiator,
    to: 'StakedArbitration Jury',
    asset: 'OCO',
    amount: 0,
    nextBlock: params.nextBlock,
    contractAddress: '0x4337000000000000000000000000000000000404',
  });
}

export async function swap(params: {
  from: string;
  fromAsset: AssetSymbol;
  toAsset: AssetSymbol;
  amountIn: number;
  amountOut: number;
  routeSummary: string;
  nextBlock: number;
}): Promise<ChainReceipt> {
  // TODO (wagmi/viem -> Base Sepolia): Call OnChainOneAMMRouter.swapExactTokensForTokens(...).
  return buildSimulatedTx({
    type: 'DEX Swap',
    title: `Swapped ${params.amountIn} ${params.fromAsset} → ${params.amountOut.toFixed(4)} ${params.toAsset}`,
    plainReceipt: `Executed via ${params.routeSummary} with Sponsored gas.`,
    from: params.from,
    to: 'OnChainOne AMM Router',
    asset: params.fromAsset,
    amount: params.amountIn,
    nextBlock: params.nextBlock,
    contractAddress: '0x4337000000000000000000000000000000000606',
  });
}

export async function addLiquidity(params: {
  from: string;
  tokenA: AssetSymbol;
  tokenB: AssetSymbol;
  amountA: number;
  nextBlock: number;
}): Promise<ChainReceipt> {
  // TODO (wagmi/viem -> Base Sepolia): Call OnChainOneAMM.addLiquidity(tokenA, tokenB, ...).
  return buildSimulatedTx({
    type: 'Liquidity',
    title: `Added Liquidity to ${params.tokenA}/${params.tokenB}`,
    plainReceipt: `Supplied ${params.amountA} ${params.tokenA} paired with ${params.tokenB} into test pool.`,
    from: params.from,
    to: `${params.tokenA}/${params.tokenB} Pool`,
    asset: params.tokenA,
    amount: params.amountA,
    nextBlock: params.nextBlock,
    contractAddress: '0x4337000000000000000000000000000000000606',
  });
}

export async function stream(params: {
  from: string;
  to: string;
  asset: AssetSymbol;
  amount: number;
  nextBlock: number;
}): Promise<ChainReceipt> {
  // TODO (wagmi/viem -> Base Sepolia): Call PaymentRouterAndStreams.createStream(recipient, rate, duration).
  return buildSimulatedTx({
    type: 'Stream Claim',
    title: `Per-Second Stream Settlement (${params.to})`,
    plainReceipt: `Streamed ${params.amount.toFixed(4)} ${params.asset} to ${params.to}.`,
    from: params.from,
    to: params.to,
    asset: params.asset,
    amount: params.amount,
    nextBlock: params.nextBlock,
    contractAddress: '0x4337000000000000000000000000000000000505',
  });
}

export const CHAIN_ADAPTER_INTERFACE_PREVIEW = `// /src/lib/chain/adapter.ts
export interface OnChainOneAdapter {
  createAccount(params: CreateAccountParams): Promise<AccountResult>;
  getBalances(address: string): Promise<Record<AssetSymbol, number>>;
  claimFaucet(to: string): Promise<ChainReceipt>;
  transfer(to: string, asset: AssetSymbol, amount: number): Promise<ChainReceipt>;
  createEscrow(jobId: string, amount: number): Promise<ChainReceipt>;
  releaseMilestone(jobId: string, idx: number): Promise<ChainReceipt>;
  openDispute(jobId: string, reason: string): Promise<ChainReceipt>;
  swap(from: AssetSymbol, to: AssetSymbol, amountIn: number): Promise<ChainReceipt>;
  addLiquidity(tokenA: AssetSymbol, tokenB: AssetSymbol, amountA: number): Promise<ChainReceipt>;
  stream(recipient: string, asset: AssetSymbol, total: number): Promise<ChainReceipt>;
}`;
