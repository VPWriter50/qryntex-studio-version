import { RouteId } from '../../types/onchainone';

export interface ModuleGuideSpec {
  title: string;
  subtitle: string;
  useCases: { persona: string; scenario: string; outcome: string }[];
  userGuideSteps: { step: string; detail: string }[];
  testnetCampaignTip: string;
  faqs: { q: string; a: string }[];
}

export const MODULE_GUIDES: Record<RouteId, ModuleGuideSpec> = {
  home: {
    title: 'OnChainOne Home Hub Guide & Ecosystem Map',
    subtitle: 'Your central platform overview connecting all 24 testnet modules, live balances, 8-layer Shared Core contracts, and the Admin Control Center.',
    useCases: [
      { persona: 'First-Time Explorer', scenario: 'Browses all 6 product pillars from one clean directory before picking a workflow.', outcome: 'Instant clarity on how everything connects.' },
      { persona: 'Operator / Founder', scenario: 'Monitors live portfolio totals, block height, and launches /admin controls in one click.', outcome: 'Unified command view across the super-app.' },
    ],
    userGuideSteps: [
      { step: '1. Check Account Snapshot & Masking', detail: 'View combined portfolio fiat value in your selected currency or mask numbers for privacy.' },
      { step: '2. Filter the 24-Module Directory', detail: 'Filter by Core Account, Work & Ops, DEX & Markets, Credit & Tax, or Ecosystem.' },
      { step: '3. Claim Faucet or Launch Money Account', detail: 'Use the top Hero buttons to mint test funds or open your full wallet workspace.' },
    ],
    testnetCampaignTip: 'Use the Home Hub directory to track which modules are Active or Simulated and jump directly into Genesis Campaign missions.',
    faqs: [
      { q: 'What is the difference between Home and Money Account?', a: 'Home is the platform-wide overview and module directory; Money Account is your dedicated multi-currency wallet, vaults, and guardrails workspace.' },
      { q: 'Where do I control features manually?', a: 'Open Admin Control Center (/admin) from the sidebar, Home Hub, or footer to toggle modules and adjust any data live.' },
    ],
  },
  'money-account': {
    title: 'Money Account Guide & Use Cases',
    subtitle: 'Your central non-custodial ERC-4337 smart account with INR equivalents, vaults, limits, and social recovery.',
    useCases: [
      { persona: 'Daily Earner in India', scenario: 'Tracks test tINR, tUSD & tAED side-by-side alongside UPI.', outcome: 'Instant clarity with INR totals & Sponsored gas.' },
      { persona: 'Startup Co-Founder', scenario: 'Creates a Business Sub-Account with spending approval rules.', outcome: 'Zero private-key sharing across teammates.' },
      { persona: 'Family Household', scenario: 'Sets daily safety caps and adds 2 recovery guardians.', outcome: 'Account recovery without a 12-word phrase.' },
    ],
    userGuideSteps: [
      { step: '1. Inspect Multi-Currency Cards', detail: 'Check live asset balances and their INR equivalent values across the 6 test assets.' },
      { step: '2. Deposit into Savings Vaults', detail: 'Switch to the Savings Vaults tab to fund a goal with simulated APY and round-ups.' },
      { step: '3. Enforce Guardrails & Sub-Accounts', detail: 'Adjust your Daily Spending Limit, manage allowlists, or approve a pending family spend request.' },
      { step: '4. Inspect Plain-Language Receipts', detail: 'Click any activity row to view human-readable proof and jump directly to the Block Explorer.' },
    ],
    testnetCampaignTip: 'Completing a Vault deposit and inspecting a transaction receipt earns progress in Track 1 of the Genesis Testnet Campaign.',
    faqs: [
      { q: 'Is OnChainOne a real financial institution?', a: 'No. OnChainOne is a non-custodial testnet smart-account interface. Test tokens have zero real monetary value.' },
      { q: 'Where are my private keys stored?', a: 'Never asked for and never stored. Transactions simulate device Passkey signatures with Sponsored gas.' },
      { q: 'What happens if I hit my Daily Spending Limit?', a: 'Outbound transfers exceeding your limit are blocked automatically until you update the safety cap.' },
    ],
  },
  'send-pay': {
    title: 'Send, Receive, QR & Payment Links Guide',
    subtitle: 'Send to @usernames, scan mock merchant QRs, generate shareable payment links, and automate recurring pulls.',
    useCases: [
      { persona: 'Peer-to-Peer Friends', scenario: 'Splits dinner or meetup bills using @username instead of 42-char hex addresses.', outcome: 'Zero typos with allowlist warning checks.' },
      { persona: 'Solo Consultant', scenario: 'Generates a fixed-amount tUSD payment link for an overseas client.', outcome: 'Client pays in 1 click with Sponsored gas.' },
      { persona: 'Creator / Café Owner', scenario: 'Displays printable handle QR or scans customer payment requests.', outcome: 'Instant confirmation and plain-language receipt.' },
    ],
    userGuideSteps: [
      { step: '1. Pick Recipient or Scan QR', detail: 'Select a quick @contact chip or open the Camera Mock QR Scanner to auto-fill @localstore.demo.' },
      { step: '2. Enter Amount & Verify INR Value', detail: 'Check the automatic INR conversion and first-time recipient safety notice.' },
      { step: '3. Review & Confirm Transfer', detail: 'Use the two-step Safety Confirmation panel to finalize your simulated Passkey signature.' },
      { step: '4. Create Links & Schedules', detail: 'Mint a reusable Payment Link or schedule Weekly/Monthly smart-account transfers below.' },
    ],
    testnetCampaignTip: 'Sending a transfer by @username completes Quest Q-2 (+150 Season Points) in the Genesis Testnet Campaign.',
    faqs: [
      { q: 'How do I test the compliance block?', a: 'Click the "Test Blocked Address" chip (sanctioned.demo) and try sending—the screening guard blocks it immediately.' },
      { q: 'Do recipients need gas tokens to receive funds?', a: 'No. Receiving is free, and outbound transfers use ERC-4337 Paymaster Sponsored gas.' },
      { q: 'Can I reverse a settled transfer?', a: 'No. Like real blockchains, confirmed transfers cannot be reversed—that is why the Safety Confirmation step exists.' },
    ],
  },
  faucet: {
    title: 'Daily Testnet Faucet Guide',
    subtitle: 'Mint free simulated tUSD, tINR, tAED, tETH, tBTC, and OCO tokens to explore all 22 modules.',
    useCases: [
      { persona: 'First-Time Tester', scenario: 'Tops up all 6 assets immediately after onboarding.', outcome: 'Ready to test Escrow, DEX, Payroll, and Remittance.' },
      { persona: 'Power Tester', scenario: 'Runs out of tUSD after stress-testing batch payroll.', outcome: 'Re-claims test liquidity in one click.' },
    ],
    userGuideSteps: [
      { step: '1. Review Drip Allocation', detail: 'Verify the exact test amounts (+500 tUSD, +25,000 tINR, +1,000 tAED, +0.25 tETH, +0.01 tBTC, +500 OCO).' },
      { step: '2. Click Claim Daily Test Funds', detail: 'Wait ~1 second while the simulated Chain Adapter mints tokens and writes block proof.' },
      { step: '3. Start Exploring Campaign Missions', detail: 'Jump back to Money Account or the Testnet Campaign page to put your test funds to work.' },
    ],
    testnetCampaignTip: 'Claiming from the Faucet auto-completes Quest Q-1 (+100 Season Points).',
    faqs: [
      { q: 'Do faucet tokens cost money or have cash value?', a: 'No. They hold zero real value and cannot be withdrawn or sold.' },
      { q: 'What if I want a fresh starting balance?', a: 'Click "Reset Demo Data" in the sidebar footer anytime to restore initial seed balances.' },
    ],
  },
  onboarding: {
    title: 'Smart Account Identity, Passkey & Human Score Guide',
    subtitle: 'Create a human-readable @username with device Passkey authentication and sybil-resistant Human Verification.',
    useCases: [
      { persona: 'Non-Crypto User', scenario: 'Enters an email alias and claims @name without writing down seed words.', outcome: 'Frictionless smart-account onboarding.' },
      { persona: 'Community Member', scenario: 'Completes Passkey + Peer Vouch checks to boost Human Score above 80.', outcome: 'Unlocks action-verified campaign rewards.' },
    ],
    userGuideSteps: [
      { step: '1. Enter Contact Alias & Handle', detail: 'Choose your unique @username (minimum 3 alphanumeric characters).' },
      { step: '2. Select Region Context', detail: 'Pick any of the 14 supported global regions (IND, EU, UAE, UK, MALAY, JAP, SKOREA, HK, AUS, NZ, SINGAPORE, USA, CANADA, LATAM)—all regions enjoy full testnet access.' },
      { step: '3. Toggle Verification Checks', detail: 'Verify your simulated Device Passkey and Peer Vouch attestation to calculate your Human Score.' },
      { step: '4. Accept Zero-Value Consent & Deploy', detail: 'Deploy your simulated ERC-4337 smart account with Sponsored gas.' },
    ],
    testnetCampaignTip: 'Maintaining a Human Score ≥ 70 is required for verified referral points in the Genesis Campaign.',
    faqs: [
      { q: 'Why does every region show full access?', a: 'Testnet mode never geo-blocks users; all 14 global regions can test every module freely.' },
      { q: 'What if I lose my phone in real life?', a: 'Your 2-of-N Social Recovery Guardians rotate your Passkey without exposing a single master seed.' },
    ],
  },
  freelancer: {
    title: 'Freelancer Marketplace, Escrow & Staked Arbitration Guide',
    subtitle: 'Neutral milestone escrow contracts with partial releases, verifiable ratings, proof-of-income CSV, and OCO jury dispute voting.',
    useCases: [
      { persona: 'Indian Developer / Designer', scenario: 'Works with an international client in tUSD without worrying about non-payment.', outcome: 'Funds are locked upfront before work starts.' },
      { persona: 'Global Startup Client', scenario: 'Releases 50% upon draft preview and final 50% on handover.', outcome: 'Granular milestone protection.' },
      { persona: 'Community Arbitrator', scenario: 'Stakes OCO test tokens and votes fairly on disputed deliverables.', outcome: 'Decentralized appealable rulings.' },
    ],
    userGuideSteps: [
      { step: '1. Post an Escrow Job', detail: 'Create a 2-milestone contract with @freelancer handle and total tUSD/tINR/tAED budget.' },
      { step: '2. Fund & Deliver Milestones', detail: 'Click Fund Escrow, then Mark Delivered to attach deliverable notes.' },
      { step: '3. Partial or Full Release', detail: 'Test Partial 50% or Release 100% payouts and rate the freelancer for on-chain attestations.' },
      { step: '4. Test Dispute & OCO Jury', detail: 'Open a dispute, stake OCO on the left panel, and cast Arbitrator Votes until the panel reaches a ruling.' },
    ],
    testnetCampaignTip: 'Funding or releasing an escrow milestone counts toward Track 2 (Work & Escrow Builder) in the Campaign.',
    faqs: [
      { q: 'What happens during Partial 50% release?', a: 'Half of the milestone payout settles to the freelancer immediately with an explorer proof hash.' },
      { q: 'How can freelancers prove income for visas or rentals?', a: 'Click "Export Proof-of-Income CSV" at the top right for a clean ledger of released escrow earnings.' },
    ],
  },
  payroll: {
    title: 'Payroll, % Splits & Live Per-Second Streams Guide',
    subtitle: 'Distribute monthly salaries in 1 click, stream compensation every second, and enforce Multi-Sig approvals.',
    useCases: [
      { persona: 'Remote Engineering Team', scenario: 'Pays global contributors in tUSD and Indian ops leads in tINR in one batch.', outcome: 'Zero manual wire spreadsheets.' },
      { persona: 'DAO / Contractor Guild', scenario: 'Streams pay continuously per second so contributors withdraw whenever needed.', outcome: 'Real-time earned pay access.' },
    ],
    userGuideSteps: [
      { step: '1. Watch Live Streams Tick', detail: 'Observe accrued tokens increasing every second and click Claim Accrued Stream.' },
      { step: '2. Launch a New 30-Day Stream', detail: 'Fill recipient details below the stream cards and start a fresh continuous stream.' },
      { step: '3. Approve Multi-Sig Queue', detail: 'Click Sign & Execute Approval on pending payroll batches to meet 2/2 quorum.' },
      { step: '4. Import/Export CSV & Run Batch', detail: 'Add team members, import/export CSV rosters, or trigger 1-Click Batch Payroll.' },
    ],
    testnetCampaignTip: 'Starting or claiming a live salary stream unlocks Track 2 builder XP.',
    faqs: [
      { q: 'Do recipients need to wait until month-end with streams?', a: 'No. As soon as seconds elapse, vested tokens can be claimed anytime.' },
      { q: 'Can % splits be customized?', a: 'Yes, each member row tracks split percentages alongside their preferred payout asset.' },
    ],
  },
  merchant: {
    title: 'Merchant Gateway & Demo Storefront Guide',
    subtitle: 'Accept instant stablecoin checkouts with embeddable HTML snippets, webhook delivery logs, escrow refunds, and dunning.',
    useCases: [
      { persona: 'Local Café (Demo Merchant Store)', scenario: 'Sells artisan coffee & studio combos at zero card-network MDR fees.', outcome: 'Instant tINR settlement + plain receipt.' },
      { persona: 'SaaS Product Builder', scenario: 'Tracks recurring Active / Past Due / Dunning subscriptions + webhooks.', outcome: 'Automated billing recovery visibility.' },
    ],
    userGuideSteps: [
      { step: '1. Buy from Demo Merchant Store', detail: 'Click "Buy with OnChainOne" on Artisan Espresso Roast or any item to simulate a live checkout.' },
      { step: '2. Inspect Orders & Webhooks', detail: 'See your order settle immediately and check the 200 OK checkout.completed webhook event.' },
      { step: '3. Test Escrow Refund & Dunning', detail: 'Refund an order back to your wallet or click a subscription status chip to cycle Active → Past Due → Dunning.' },
      { step: '4. Copy Embed Snippet & Export CSV', detail: 'Grab the HTML widget snippet or download your Settlement Report CSV.' },
    ],
    testnetCampaignTip: 'Completing a Demo Merchant Store purchase verifies Quest Q-3 (+200 Season Points).',
    faqs: [
      { q: 'How do merchants integrate OnChainOne?', a: 'Copy the <onchainone-checkout> web component snippet and subscribe to signed webhook events.' },
      { q: 'Are refunds supported?', a: 'Yes, escrow-backed checkouts support 1-click refund settlement back to the buyer handle.' },
    ],
  },
  remittance: {
    title: 'Global Remittance Corridors Guide',
    subtitle: 'Compare OnChainOne simulated corridors across 13 global regions into India against Wise, Western Union, and Traditional Wire Transfers.',
    useCases: [
      { persona: 'NRI Sending Home from UAE/USA/UK/EU/SG', scenario: 'Compares exact INR payout after spreads before sending.', outcome: 'Transparent savings vs ~3.5% wire fees.' },
      { persona: 'APAC & LATAM Senders', scenario: 'Tests corridors from Malaysia, Japan, South Korea, HK, Australia, NZ, Canada, and LATAM.', outcome: 'Unified 3-step settlement tracking.' },
    ],
    userGuideSteps: [
      { step: '1. Choose Any of 13 Corridors', detail: 'Click UAE, USA, EU, UK, Singapore, Malaysia, Japan, South Korea, Hong Kong, Australia, NZ, Canada, or LATAM → India.' },
      { step: '2. Compare Cost Chart & Payouts', detail: 'Review the interactive BarChart comparing recipient INR payout across providers.' },
      { step: '3. Preview & Confirm 3-Step Flow', detail: 'Step through On-Ramp (Sim) → Stablecoin Transit → INR Off-Ramp (Sim).' },
      { step: '4. Track Recipient Payout', detail: 'Verify delivery in the Recipient Payout Tracker below.' },
    ],
    testnetCampaignTip: 'Executing any cross-border corridor remittance completes Quest Q-4 (+200 Season Points).',
    faqs: [
      { q: 'Are the Wise/WU/Wire comparisons live quotes?', a: 'No, they are illustrative benchmark percentages to visualize spread and speed differences.' },
      { q: 'How do fiat INR payouts work in production?', a: 'Strictly via licensed AD-II / FIU-IND edge partners; this build simulates INR credit via tINR.' },
    ],
  },
  dex: {
    title: 'DEX, Stablecoin FX & Split-Route Aggregator Guide',
    subtitle: 'Swap test assets with OCO staker fee discounts, split-route previews, liquidity pools, limit/DCA orders, and order books.',
    useCases: [
      { persona: 'FX Treasury Operator', scenario: 'Converts tAED or tUSD into tINR via low-slippage StableFX pools.', outcome: 'Tight FX curve pricing without intermediary markups.' },
      { persona: 'Liquidity Provider', scenario: 'Adds tUSD/tINR liquidity and tracks simulated APR and LP share ownership.', outcome: 'Hands-on AMM mechanics practice.' },
    ],
    userGuideSteps: [
      { step: '1. Pick Tokens & Slippage', detail: 'Select Pay and Receive assets, choose slippage tolerance (0.1%–1.0%), and inspect the 70/30 Split-Route preview.' },
      { step: '2. Execute Swap', detail: 'Sign the swap—if you stake ≥ 500 OCO, you automatically see a -4 bps fee discount.' },
      { step: '3. Provide Liquidity', detail: 'Switch to Liquidity & FX Pools to add or remove LP shares.' },
      { step: '4. Place Limit / DCA Orders', detail: 'Inspect the live simulated Order Book and place Limit or recurring DCA orders.' },
    ],
    testnetCampaignTip: 'Executing a Split-Route Swap unlocks Quest Q-5 (+250 Season Points).',
    faqs: [
      { q: 'How do I lower my swap fees?', a: 'Stake 500+ OCO on the OCO Token page to activate Tier 2 (-4 bps) or 1,500+ OCO for Tier 3 (-8 bps).' },
      { q: 'Is there any real liquidity loss risk here?', a: 'No, all pool reserves and LP shares are testnet-only simulations.' },
    ],
  },
  markets: {
    title: 'Markets Explorer & Project Registry Guide',
    subtitle: 'Sortable token analytics directory with watchlists, 7-day charts, verified flags, and community token listing submission.',
    useCases: [
      { persona: 'Market Researcher', scenario: 'Sorts testnet assets by Market Cap or 24h % change and inspects token sparklines.', outcome: 'Fast overview of verified stablecoins & assets.' },
      { persona: 'Testnet Token Builder', scenario: 'Submits a custom testnet project entry to the directory.', outcome: 'Instant preview inside the Explorer table.' },
    ],
    userGuideSteps: [
      { step: '1. Sort & Star Watchlist', detail: 'Toggle Market Cap or 24h % sorting and star favorite tokens.' },
      { step: '2. Click Any Row for Chart Details', detail: 'Inspect the 7-day Recharts AreaChart and asset description on the right.' },
      { step: '3. Submit a Project Listing', detail: 'Fill the Submit Project form to test adding a new unverified listing badge.' },
    ],
    testnetCampaignTip: 'Inspect asset volatility here before practicing allocations in Paper Trading.',
    faqs: [
      { q: 'What does the Verified checkmark indicate?', a: 'Official OnChainOne core test assets carry Verified status; user-submitted listings appear as NEW until reviewed.' },
    ],
  },
  'paper-trading': {
    title: 'Paper Trading & Synthetic Assets Guide',
    subtitle: 'Simulated stocks, ETFs, commodities, and crypto baskets labeled "Simulated, no value, not securities".',
    useCases: [
      { persona: 'Beginner Investor', scenario: 'Tests portfolio diversification across sNIFTY50, sGOLD, and sNASDAQ using virtual cash.', outcome: 'Zero financial risk learning environment.' },
      { persona: 'Challenge Competitor', scenario: 'Competes on the Testnet Season Leaderboard for best simulated allocation.', outcome: 'Earns campaign recognition without real capital.' },
    ],
    userGuideSteps: [
      { step: '1. Review Virtual Cash & Portfolio Value', detail: 'Check your starting 10,000 tUSD simulated paper cash and allocation donut chart.' },
      { step: '2. Buy or Sell Synthetic Units', detail: 'Choose any synthetic ticker, enter unit size, and execute Buy or Sell.' },
      { step: '3. Track Leaderboard Standing', detail: 'Monitor your live PnL holdings and season challenge ranking.' },
    ],
    testnetCampaignTip: 'Executing paper trades builds diversification practice for Track 4 of the campaign.',
    faqs: [
      { q: 'Are synthetic stocks real securities or derivatives?', a: 'No. They are strictly simulated educational price trackers with zero real value and are not securities.' },
    ],
  },
  treasury: {
    title: 'Business Treasury & Risk-Labeled Yield Guide',
    subtitle: 'Manage multi-currency operating reserves, execute bulk payouts, export accounting CSVs, and compare simulated yield risk tiers.',
    useCases: [
      { persona: 'Startup CFO / Founder', scenario: 'Separates liquid tINR runway from tUSD operating capital and exports monthly books.', outcome: 'Clean CA-ready CSV audit trails.' },
      { persona: 'Ops Lead', scenario: 'Compares Low Risk vs Medium Risk vs Credit Risk simulated yield wrappers.', outcome: 'Clear risk disclosure alongside yield figures.' },
    ],
    userGuideSteps: [
      { step: '1. Inspect Reserve Allocation Chart', detail: 'View your operating reserves broken down visually by currency and risk tier.' },
      { step: '2. Compare Risk-Labeled Yield Options', detail: 'Evaluate simulated T-Bill, StableFX LP, and Supply Chain pools.' },
      { step: '3. Run Bulk Payout or Export CSV', detail: 'Trigger batch contributor disbursements or export accounting logs.' },
    ],
    testnetCampaignTip: 'Exporting treasury accounting CSVs prepares businesses for Track 2 operations.',
    faqs: [
      { q: 'Why are yield options explicitly risk-labeled?', a: 'Every yield mechanism carries distinct smart-contract, FX, or credit risks; labeling prevents hidden risk surprises.' },
    ],
  },
  'supply-chain': {
    title: 'Supply Chain Invoice Finance Demo Guide',
    subtitle: 'Interactive 3-role workflow (Exporter, Financier, Buyer) demonstrating tokenized invoice discounting and due-date auto-settlement.',
    useCases: [
      { persona: 'MSME Exporter (Surat / Tiruppur)', scenario: 'Needs working capital immediately instead of waiting 45 days for buyer payment.', outcome: 'Sells tokenized invoice at a small discount upfront.' },
      { persona: 'Liquidity Financier', scenario: 'Funds verified export invoices at a discount and receives face value on due date.', outcome: 'Transparent escrow-enforced settlement.' },
    ],
    userGuideSteps: [
      { step: '1. Switch to Exporter Role', detail: 'Mint a new on-chain export invoice with face value, discount offer, and due date.' },
      { step: '2. Switch to Financier Role', detail: 'Fund the invoice at the discounted price—watch the Status Timeline advance.' },
      { step: '3. Switch to Buyer Role', detail: 'Click Auto-Settle Face Value to complete the 4-stage supply chain lifecycle.' },
    ],
    testnetCampaignTip: 'Completing a full 3-role invoice lifecycle demonstrates real-world MSME credit rails.',
    faqs: [
      { q: 'Why is there a 3-role toggle on one screen?', a: 'So a single tester can experience Exporter, Financier, and Buyer perspectives seamlessly without creating 3 separate browsers.' },
    ],
  },
  reputation: {
    title: 'On-Chain Reputation & Portable Credit Guide',
    subtitle: 'Transparent 0–900 score computed from your real test payment, escrow, and human verification actions with granular consent.',
    useCases: [
      { persona: 'Independent Freelancer', scenario: 'Uses proven on-chain escrow completion history to qualify for working capital.', outcome: 'Portable credit score you control.' },
      { persona: 'Privacy-Conscious User', scenario: 'Grants or revokes score visibility per external lender protocol.', outcome: 'Zero unauthorized credit pulls.' },
    ],
    userGuideSteps: [
      { step: '1. Inspect Score Breakdown Chart', detail: 'See how Human Score, Transaction Consistency, and Escrow Contracts shape your score.' },
      { step: '2. Copy Verifiable Credential', detail: 'Export your shareable attestation proof string in 1 click.' },
      { step: '3. Manage Lender Consents', detail: 'Toggle access on or off for individual partner protocols.' },
    ],
    testnetCampaignTip: 'Completing campaign quests increases your transaction count and boosts your Credit Score live.',
    faqs: [
      { q: 'Does denying a lender affect my score?', a: 'No, your score remains intact—revoking consent simply prevents that partner from reading it.' },
    ],
  },
  'savings-circles': {
    title: 'Rotating Savings Circles (Chit-Style Demo) Guide',
    subtitle: 'Community rotating savings pots with round trackers and shared pool visibility (Simulated; legal review required before launch).',
    useCases: [
      { persona: 'Trusted Builder Cohort', scenario: 'Pools monthly test tINR together and tracks round-by-round contributions.', outcome: 'Transparent on-chain ledger replaces paper notebooks.' },
    ],
    userGuideSteps: [
      { step: '1. Create or Join a Circle', detail: 'Launch a new circle or join an existing rotating savings group.' },
      { step: '2. Contribute to Current Round', detail: 'Click Contribute Now to record your round deposit with an explorer tx hash.' },
      { step: '3. Track Round Pot Progress', detail: 'Monitor member participation and total pot size.' },
    ],
    testnetCampaignTip: 'Joining and contributing to a circle tests shared multi-party smart-account pooling.',
    faqs: [
      { q: 'Why does it say legal review required before launch?', a: 'Chit funds and ROSCAs are regulated under specific national laws (such as the Chit Funds Act in India) and require licensing before real-money launch.' },
    ],
  },
  tax: {
    title: 'India VDA Tax & 1% TDS Estimator Guide',
    subtitle: 'Educational calculator importing your simulated wallet ledger to model 30% VDA gains + 4% cess and 1% TDS.',
    useCases: [
      { persona: 'Indian Web3 Earner', scenario: 'Estimates potential tax exposure across DEX swaps and settlements before filing.', outcome: 'Instant CA-ready CSV summary.' },
    ],
    userGuideSteps: [
      { step: '1. Review Imported Ledger Volume', detail: 'The estimator automatically scans your Transfer, Swap, Remittance, and Merchant checkout history.' },
      { step: '2. Tune Gain Margin & TDS Threshold', detail: 'Adjust assumed gain % and threshold parameters to see live Recharts breakdown updates.' },
      { step: '3. Download Accountant CSV', detail: 'Export every ledger entry with estimated 1% TDS columns.' },
    ],
    testnetCampaignTip: 'Run swaps and remittances first, then return here to see how your VDA ledger updates live.',
    faqs: [
      { q: 'Do I owe real taxes on OnChainOne testnet tokens?', a: 'Zero. Testnet tokens have no monetary value and incur zero tax liability. This is purely an educational tool.' },
    ],
  },
  quests: {
    title: 'Genesis Testnet Campaign, Social Tasks & Detailed Guides',
    subtitle: 'Structured 4-Track campaign, Twitter/Telegram/LinkedIn social follows, recurring 3x+ Like/Repost/Comment missions, claimable badges, and referrals.',
    useCases: [
      { persona: 'Testnet Explorer', scenario: 'Follows guided missions across payments, escrow, remittance, and DEX.', outcome: 'Earns Season Points & verifiable Testnet Badges.' },
      { persona: 'Community Ambassador', scenario: 'Follows X (Twitter), Telegram, and LinkedIn, and regularly likes, reposts, and comments at least 3+ times.', outcome: 'Unlocks the Community Voice Badge plus ongoing streak points.' },
    ],
    userGuideSteps: [
      { step: '1. Follow Official Channels', detail: 'Follow OnChainOne on Twitter (X), Telegram, and LinkedIn and verify your handle for instant points.' },
      { step: '2. Like, Repost & Comment (3x+ Minimum)', detail: 'Regularly like, repost, and comment on official campaign posts at least 3 times each to hit milestone bonuses—and keep going beyond 3x for recurring points.' },
      { step: '3. Complete the 4 Product Tracks', detail: 'Run missions inside Core Money, Work & Escrow, Cross-Border FX, and Ecosystem Integrity.' },
      { step: '4. Claim Badges & Invite Peers Safely', detail: 'Claim track and community badges onto your Identity Profile and share your referral link.' },
    ],
    testnetCampaignTip: 'Follow all 3 channels (Twitter, Telegram, LinkedIn) and hit at least 3 Likes, 3 Reposts, and 3 Comments to unlock the Genesis Community Voice Badge!',
    faqs: [
      { q: 'Why do Like, Repost, and Comment tasks ask for 3 times and more?', a: 'Consistent community participation matters more than one-off clicks. Hitting 3/3 unlocks the milestone bonus, and every additional check-in beyond 3 continues earning recurring Season Points.' },
      { q: 'Do Season Points equal an airdrop promise or token sale?', a: 'No. There is no token sale and Season Points are strictly testnet recognition metrics.' },
      { q: 'How are referrals protected against bots?', a: 'Points only credit after the referred user reaches a verified Human Score and completes an on-chain test action.' },
    ],
  },
  transparency: {
    title: 'Public Transparency & Integrity Telemetry Guide',
    subtitle: 'Live visual charts comparing raw wallet counts vs verified human accounts, transaction growth, and 30-day retention cohorts.',
    useCases: [
      { persona: 'Ecosystem Researcher', scenario: 'Audits authentic human adoption vs automated sybil wallets.', outcome: 'Full data transparency without spin.' },
    ],
    userGuideSteps: [
      { step: '1. Inspect Verified vs Raw Chart', detail: 'Compare green verified user growth against total raw wallet creation.' },
      { step: '2. Review Tx Volume & Retention Cohorts', detail: 'Examine daily sponsored transactions and 30-day cohort retention rates.' },
    ],
    testnetCampaignTip: 'Higher Human Verification scores directly strengthen the green verified cohort curve.',
    faqs: [
      { q: 'Why publish both Raw and Verified user metrics?', a: 'Web3 metrics are often inflated by bot farms; separating human-verified accounts builds honest accountability.' },
    ],
  },
  'oco-token': {
    title: 'OCO Test Token, Staking & Governance Guide',
    subtitle: 'Understand the non-monetary utility of OCO: DEX fee-discount tiers, arbitrator staking, and governance proposal voting.',
    useCases: [
      { persona: 'Active DEX Trader', scenario: 'Stakes 500+ OCO to cut swap spreads on tUSD/tINR pairs.', outcome: 'Automatic -4 bps to -8 bps fee discount.' },
      { persona: 'Protocol Voter', scenario: 'Votes on OIP governance proposals weighted by staked OCO.', outcome: 'Direct voice in simulated protocol parameters.' },
    ],
    userGuideSteps: [
      { step: '1. Check Your Staking Tier Donut', detail: 'View your staked OCO vs wallet OCO and current fee-discount tier.' },
      { step: '2. Stake Additional OCO', detail: 'Test staking 200+ OCO to reach Tier 2 or Tier 3.' },
      { step: '3. Vote on Active Proposals', detail: 'Cast For or Against votes on OIP-01 and OIP-02 and verify the governance tx hash.' },
    ],
    testnetCampaignTip: 'Staking OCO and voting on a governance proposal builds your Ecosystem Integrity track.',
    faqs: [
      { q: 'Is there an OCO token sale or ICO?', a: 'No. OCO is strictly test-only with zero real value and zero public sale.' },
    ],
  },
  explorer: {
    title: 'Mock Block Explorer & Shared Core Contracts Guide',
    subtitle: 'Inspect simulated Base Sepolia blocks, transaction proof hashes, Sponsored gas tags, and all 8 Shared Core contract layers.',
    useCases: [
      { persona: 'Curious Founder / Auditor', scenario: 'Verifies every plain-language receipt corresponds to a simulated block & contract address.', outcome: 'End-to-end auditability.' },
    ],
    userGuideSteps: [
      { step: '1. Filter Transactions', detail: 'Search by 0x tx hash, @username, or action title.' },
      { step: '2. Click Any Row for Receipt Modal', detail: 'Open the full plain-language proof popup.' },
      { step: '3. Inspect the 8-Layer Shared Core', detail: 'Review contract addresses and OpenZeppelin standards at the bottom.' },
    ],
    testnetCampaignTip: 'Verify any campaign action tx hash right here in the explorer.',
    faqs: [
      { q: 'Are these transactions on live Base Sepolia RPC yet?', a: 'They run on the in-browser Chain Adapter simulation; Settings → Developer explains how to swap in live Base Sepolia.' },
    ],
  },
  learn: {
    title: 'End-to-End Testnet User Guides & Help Center',
    subtitle: 'Complete walkthrough manuals, scam protection warnings, and interactive support logging.',
    useCases: [
      { persona: 'New Testnet Participant', scenario: 'Reads the full 8-chapter Testnet Playbook before testing complex modules.', outcome: 'Mastery of every OnChainOne workflow in 5 minutes.' },
    ],
    userGuideSteps: [
      { step: '1. Pick a Detailed Guide Tab', detail: 'Browse step-by-step manuals for Smart Accounts, Escrow, Remittance, Merchant, DEX, and Tax.' },
      { step: '2. Review Security Rules', detail: 'Confirm zero seed phrase policies and scam warning tips.' },
      { step: '3. Log Testnet Feedback', detail: 'Submit a simulated bug report or feature request at the bottom.' },
    ],
    testnetCampaignTip: 'Use these detailed walkthroughs to breeze through all 4 Genesis Testnet Campaign tracks.',
    faqs: [
      { q: 'How do I restart everything from scratch?', a: 'Click "Reset Demo Data" in the sidebar footer at any time.' },
    ],
  },
  settings: {
    title: 'Settings, JSON Backup & Developer Chain Adapter Guide',
    subtitle: 'Configure region defaults, export full account backups, and inspect the typed wagmi/viem upgrade path.',
    useCases: [
      { persona: 'Developer / Architect', scenario: 'Inspects Chain Adapter methods ready to connect to Base Sepolia contracts.', outcome: 'Zero UI rewrite needed when going live.' },
    ],
    userGuideSteps: [
      { step: '1. Choose Any of 14 Regions', detail: 'Switch between IND, EU, UAE, UK, MALAY, JAP, SKOREA, HK, AUS, NZ, SINGAPORE, USA, CANADA, and LATAM.' },
      { step: '2. Export Account JSON', detail: 'Download your complete local ledger state for safekeeping.' },
      { step: '3. Toggle Developer Preview Flag', detail: 'Inspect Chain Adapter contract methods and Base Sepolia preview mode.' },
    ],
    testnetCampaignTip: 'Export your JSON ledger as a snapshot of your Genesis Campaign progress.',
    faqs: [
      { q: 'Does switching regions disable any modules?', a: 'No! All 14 selected regions enjoy full unrestricted testnet access.' },
    ],
  },
  admin: {
    title: 'Platform Admin Control Center Guide',
    subtitle: '8-tab manual operations center covering all 24 modules, balance mint/burn, faucet drips, escrow overrides, DEX/FX tuning, block injection, and 14-region flags.',
    useCases: [
      { persona: 'Founder / Platform Operator', scenario: 'Controls module availability, adjusts faucet amounts, resolves disputes, and exports full system snapshots.', outcome: 'Complete manual control over every workflow.' },
      { persona: 'Compliance & Risk Officer', scenario: 'Manages sanctions lists, toggles 14-region matrices, and publishes global maintenance/incident banners.', outcome: 'Immediate operational governance.' },
    ],
    userGuideSteps: [
      { step: '1. Toggle Modules & Global Switches', detail: 'Use Overview & Modules (24) tabs to enable/pause sections or set inline notices.' },
      { step: '2. Mint/Burn Balances & Configure Faucet', detail: 'Adjust any test asset balance, vault APY, or daily faucet drip in Treasury & Faucet.' },
      { step: '3. Override Escrow, DEX, Markets & Campaign', detail: 'Manually settle disputes, tune pool APRs, shock synthetic prices, or inject Explorer blocks.' },
    ],
    testnetCampaignTip: 'Every manual Admin override is logged inside the Audit & Snapshots tab for full traceability.',
    faqs: [
      { q: 'What happens if I turn on Global Maintenance Mode?', a: 'All user routes show a maintenance screen while /admin stays unlocked so you can revert anytime.' },
      { q: 'Why are all 14 regions unlocked in this build?', a: 'Per product policy, testnet access is open across IND, EU, UAE, UK, MALAY, JAP, SKOREA, HK, AUS, NZ, SINGAPORE, USA, CANADA, and LATAM.' },
    ],
  },
  terms: {
    title: 'Terms of Use Guide',
    subtitle: 'Legal template requiring formal counsel review before any production launch.',
    useCases: [{ persona: 'Founder / Legal Counsel', scenario: 'Reviews testnet zero-value boundaries.', outcome: 'Clear baseline disclosure.' }],
    userGuideSteps: [{ step: '1. Read Disclosure', detail: 'Verify zero-value testnet terms before sharing with external testers.' }],
    testnetCampaignTip: 'Testnet participation is governed by these zero-value terms.',
    faqs: [{ q: 'Is this final legal text?', a: 'No, it is marked "Template — requires legal review".' }],
  },
  privacy: {
    title: 'Privacy Policy & Client-Side Data Vault Guide',
    subtitle: 'Full 7-section privacy framework with live localStorage byte inventory, granular consent toggles, JSON export, and 1-click erasure.',
    useCases: [
      { persona: 'Privacy-Conscious Tester', scenario: 'Inspects exact bytes stored in browser localStorage and enables Balance Masking + Strict Allowlist Mode.', outcome: 'Zero external PII or raw key exposure.' },
      { persona: 'Global Compliance Reviewer', scenario: 'Verifies India DPDP, EU/UK GDPR, UAE PDPL, and Singapore PDPA alignment across 14 regions.', outcome: 'Clear data-minimization architecture.' },
    ],
    userGuideSteps: [
      { step: '1. Audit Browser Storage Inventory', detail: 'Check live record counts and KB stored inside your localStorage vault.' },
      { step: '2. Toggle Granular Privacy Controls', detail: 'Enable Balance Privacy Masking, Strict Allowlist Mode, or Leaderboard Opt-In live.' },
      { step: '3. Export or Erase Local Data', detail: 'Download a portable JSON archive or execute 1-click Right-to-Erasure wipe.' },
    ],
    testnetCampaignTip: 'Zero personal documents, Aadhaar/PAN, or seed phrases are ever requested in any campaign mission.',
    faqs: [
      { q: 'Does OnChainOne send my wallet data to external analytics servers?', a: 'No. All simulated account state resides strictly in your browser localStorage under your control.' },
      { q: 'What does Erase All Local Data do?', a: 'It deletes local testnet storage and resets privacy preferences back to clean defaults.' },
    ],
  },
  risk: {
    title: 'Risk Disclosure Guide',
    subtitle: 'Experimental smart-contract and simulated module risk notice.',
    useCases: [{ persona: 'Tester / Reviewer', scenario: 'Reviews simulated yields, paper trading, and circle disclaimers.', outcome: 'Transparent risk boundaries.' }],
    userGuideSteps: [{ step: '1. Review Module Disclaimers', detail: 'Confirm simulated products hold zero real-world financial obligation.' }],
    testnetCampaignTip: 'Always verify you are operating in Testnet mode.',
    faqs: [{ q: 'Can I lose real money here?', a: 'No, no real funds or keys are connected.' }],
  },
};
