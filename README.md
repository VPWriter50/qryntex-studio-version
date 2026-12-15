# OnChainOne — TESTNET-ONLY Financial Super-App

**IMPORTANT DISCLAIMER**: OnChainOne is a **TESTNET-ONLY, non-custodial** software demonstration built in India for global users. **All tokens (`tUSD`, `tINR`, `tAED`, `tETH`, `tBTC`, `OCO`) have zero real value.** There is no token sale, no custody of user funds, and no licensed fiat settlement in this build.

## Single Constant Rename
To rename the product globally across every screen, header, footer, and receipt, update `APP_NAME` in `/src/lib/config.ts`.

## Architecture & Simulated Chain Adapter (`/src/lib/chain/adapter.ts`)
There is **no real blockchain connection** in this build. All transfers, escrow locks, streams, swaps, and receipts execute against `/src/lib/chain/adapter.ts` backed by persistent browser state (`Zustand` + `localStorage` under key `onchainone-testnet-store-v1`).

Every function in `/src/lib/chain/adapter.ts` (`createAccount`, `getBalances`, `transfer`, `claimFaucet`, `createEscrow`, `releaseMilestone`, `openDispute`, `swap`, `addLiquidity`, `stream`) includes explicit `// TODO (wagmi/viem -> Base Sepolia)` markers showing where real Base Sepolia (`chainId: 84532`) contract calls drop in.

### Swapping in Real Base Sepolia Contracts
1. Deploy `/contracts/OnChainOneCore.sol` to Base Sepolia using Foundry (`forge test` against `/contracts/OnChainOneCore.t.sol` first).
2. Configure `wagmi` + `viem` + ERC-4337 Paymaster transport for chain ID `84532`.
3. Replace the simulated promise body of each typed function in `/src/lib/chain/adapter.ts` with `writeContract` / `readContract` calls while keeping the UI components and Zustand selectors untouched.

## Included Modules (22 Modules + Legal Templates)
1. **Onboarding & Identity + Daily Test Faucet** (`Passkey` simulation, `@username`, Human Score, EN/HI toggle, zero private key storage)
2. **Money Account Home** (Multi-currency balances with INR equivalents, Quick Actions, Savings Vaults, Spending Limits, Allowlists, Sub-Accounts, Social Recovery Guardians, Simulated Partner Top-Up)
3. **Send / Receive / Pay** (`@username` transfers, Mock Camera QR scanner, Payment Links, Scheduled Payments, Merchant QR)
4. **Freelancer Escrow** (Milestone contracts, partial/full release, OCO-staked Arbitrator Jury voting, Proof-of-Income CSV)
5. **Payroll & Live Salary Streams** (1-click batch payroll, % splits, live ticking per-second streams, Multi-Sig approval queue, CSV import/export)
6. **Merchant Gateway & Demo Chai Shop** (Interactive checkout, embeddable HTML snippet, escrow refunds, webhook log, subscription dunning)
7. **Remittance Corridors** (`UAE / US / SG / UK → India` comparison vs Traditional Wire / Wise / Western Union, 3-step tracker)
8. **DEX & FX Router** (Split-route aggregator preview, stablecoin FX pools, limit/DCA orders, simulated order book, Recharts curve)
9. **Markets Explorer** (Sortable table, watchlist, token detail charts, project listing submission)
10. **Paper Trading Sandbox** (Simulated stocks/ETFs/commodities labeled `"Simulated, no value, not securities"`)
11. **Business Treasury** (Multi-currency reserves, bulk payouts, accounting CSV, risk-labeled yield simulations)
12. **Supply Chain Finance Demo** (3-role Exporter / Financier / Buyer invoice lifecycle)
13. **Reputation & Credit Layer** (Score from payment/escrow history, shareable credentials, lender consent controls)
14. **Savings Circles** (Chit-style rotating pot tracker marked `"Simulated; legal review required before launch"`)
15. **India VDA Tax Tool** (30% VDA & 1% TDS educational calculator + accountant CSV export)
16. **Points, Quests & Referrals** (Action-verified quests & anti-bot integrity explainer)
17. **Transparency Dashboard** (Recharts charts for verified vs raw DAU, tx volume, 30-day cohorts)
18. **OCO Token & Governance** (Fee-discount tiers, staking, governance proposal voting)
19. **Mock Block Explorer** (Inspect simulated blocks, tx hashes, Sponsored gas proofs, and 8 Shared Core contracts)
20. **Learn & Help** (Plain-language guides, scam warnings, support form)
21. **Settings & Developer** (Data JSON export, language/region controls, Chain Adapter inspector)
22. **Compliance Admin (`/admin`)** (Interactive geo-gating flags, sanctions check mock, incident banner toggle)
