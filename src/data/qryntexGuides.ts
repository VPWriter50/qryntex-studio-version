import { ContextualGuide } from '../types/qryntex';

export const CONTEXTUAL_GUIDES: Record<string, ContextualGuide> = {
  'dashboard-overview': {
    id: 'dashboard-overview',
    title: 'Main Workspace Dashboard',
    capability: 'SIMULATION',
    networkOrStorage: 'Base Sepolia Testnet + Local Browser State',
    whatIsIt:
      'Your central command screen showing platform health, network boundaries, recent activity, open business DealFlow items, watched markets, and learning progress.',
    whyItExists:
      'Instead of forcing you to hunt through separate tools, this overview connects all six divisions into one transparent status screen.',
    whenToUse:
      'Start here whenever you sign in, switch between Base Sepolia (write testnet) and Base Mainnet (read-only), or launch a guided cross-division journey.',
    whoIsItFor:
      'First-time explorers, operations leads, researchers, and builders evaluating how Qryntex connects intelligence, trust, and workflows.',
    beforeStarting: [
      'Check the network indicator in the top bar (Base Sepolia allows experimental testnet actions; Base Mainnet is strictly read-only).',
      'No seed phrase or private key is ever requested.',
    ],
    whatToEnter:
      'You do not need to enter data here—use the Quick Actions, Connected Journeys, or left navigation to jump into a workflow.',
    fieldDefinitions: [
      { field: 'Capability Badge', meaning: 'Shows whether a feature runs as TESTNET, READ ONLY, SIMULATION, LOCAL, or RESEARCH.' },
      { field: 'Network Status', meaning: 'Confirms whether you are inspecting Base Mainnet (read-only) or experimenting on Base Sepolia.' },
      { field: 'Data Freshness', meaning: 'Displays when illustrative sample market or research feeds were last refreshed.' },
    ],
    actionOutcomes: [
      { action: 'Launch Connected Journey', outcome: 'Navigates you step-by-step across related divisions (e.g., Business Procurement or Wallet Safety).' },
      { action: 'Switch Network Mode', outcome: 'Toggles write capability between Base Sepolia (experimental testnet) and Base Mainnet (read-only).' },
    ],
    afterCompletion:
      'Pick any division in the left sidebar or follow one of the 6 Connected User Journeys below.',
    whatCanGoWrong: [
      'Confusing Base Sepolia testnet numbers with real money—all testnet tokens have zero intended monetary value.',
      'Attempting write actions while Base Mainnet (read-only) is selected—the platform will prompt you to switch to Base Sepolia.',
    ],
    whatItDoesNotDo: [
      'Does not move real fiat money, execute live mainnet trades, or act as a bank or regulated custodian.',
    ],
    whatToDoNext: {
      label: 'Explore Identity & Trust Centre first',
      division: 'identity-trust',
      subView: 'trust-disclaimers',
    },
  },
  'payments-workflow': {
    id: 'payments-workflow',
    title: 'Payments & Settlement Experimentation',
    capability: 'SIMULATION',
    networkOrStorage: 'Local Simulation + Base Sepolia Testnet',
    whatIsIt:
      'A unified workspace for testing QR payment requests, P2P transfers, checkout previews, transfer/remittance cost simulations, recurring obligations, split bills, and milestone escrows.',
    whyItExists:
      'To let teams and learners understand how digital payment requests, fee comparisons, and conditional escrows behave before ever touching real production rails.',
    whenToUse:
      'Use when testing a QR payment flow, modeling cross-border transfer fees, tracking a local split bill, or simulating a milestone escrow on Base Sepolia.',
    whoIsItFor:
      'Product teams, learners, and small businesses testing Web3 payment UX safely.',
    beforeStarting: [
      'Check the badge on each tab: some tools are pure SIMULATION/LOCAL, while others support Base Sepolia TESTNET confirmation.',
      'Ensure you are on Base Sepolia if testing an on-chain testnet preview.',
    ],
    whatToEnter:
      'Enter a counterparty label or 0x address, an experimental amount (e.g., 250 QRYN or USDC-test), and a clear memo describing the payment purpose.',
    fieldDefinitions: [
      { field: 'Counterparty / Recipient', meaning: 'Human-readable name or public 0x address receiving the simulated or testnet request.' },
      { field: 'Execution Mode', meaning: 'Explicitly labels whether the action stays LOCAL/SIMULATION in your browser or prepares a Base Sepolia TESTNET preflight.' },
      { field: 'Estimated Fee / Gas', meaning: 'Illustrative fee preview; testnet gas uses free experimental Base Sepolia ETH.' },
    ],
    actionOutcomes: [
      { action: 'Preview & Confirm', outcome: 'Opens the Transaction Preflight modal so you can inspect parameters and warnings before recording the action.' },
      { action: 'Generate QR Request', outcome: 'Creates an interactive QR code and local request record you can test immediately.' },
    ],
    afterCompletion:
      'The action is logged in your local Payments Activity table with an honest status label (Simulated, Local Draft, or Testnet Confirmed).',
    whatCanGoWrong: [
      'Entering an invalid 0x address for a testnet interaction will block submission with an inline validation message.',
      'Expecting a live bank wire or card settlement—this environment never connects to live banking rails.',
    ],
    whatItDoesNotDo: [
      'Does not process real fiat cards, SWIFT wires, ACH transfers, or mainnet crypto payments.',
    ],
    whatToDoNext: {
      label: 'Connect a business invoice in DealFlow',
      division: 'business',
      subView: 'dealflow',
    },
  },
  'business-dealflow': {
    id: 'business-dealflow',
    title: 'Business Operations & DealFlow Lifecycle',
    capability: 'LOCAL',
    networkOrStorage: 'Browser Local Storage + Optional Base Sepolia Escrow',
    whatIsIt:
      'A structured B2B workflow connecting every step of a commercial engagement: Counterparty → Work / RFQ → Quotation → Purchase Order → Delivery → Evidence → Invoice → Reconciliation.',
    whyItExists:
      'Businesses rarely struggle with one isolated payment; they struggle when quotes, purchase orders, delivery proof, and invoices live in disconnected spreadsheets.',
    whenToUse:
      'Use when onboarding a vendor, issuing a Request for Quotation (RFQ), tracking delivery evidence, or reviewing how procurement links to invoicing.',
    whoIsItFor:
      'Founders, operations managers, procurement leads, and freelancers managing multi-step engagements.',
    beforeStarting: [
      'Have a counterparty name, scope summary, and agreed experimental amount ready.',
      'Remember that all records are stored locally in your browser for workflow preview.',
    ],
    whatToEnter:
      'Create a new DealFlow item with Counterparty, Engagement Title, and Estimated Value, then advance stages as evidence and invoices are verified.',
    fieldDefinitions: [
      { field: 'RFQ Reference', meaning: 'Request for Quotation ID that initiated the commercial bid.' },
      { field: 'Purchase Order (PO)', meaning: 'Formal commitment number created after a quotation is accepted.' },
      { field: 'Delivery Evidence', meaning: 'Note, tracking ID, or proof hash showing work or goods arrived before invoicing.' },
    ],
    actionOutcomes: [
      { action: 'Advance Next Stage', outcome: 'Moves the DealFlow record forward one stage (e.g., PO → Delivery → Evidence → Invoice) and auto-generates the next reference ID.' },
      { action: 'Create Counterparty / Deal', outcome: 'Adds a new connected business record stored locally in your browser.' },
    ],
    afterCompletion:
      'Once a deal reaches Reconciliation, its invoice status updates across both the DealFlow board and the Invoice & Procurement table.',
    whatCanGoWrong: [
      'Advancing to Invoice without recording Delivery Evidence triggers a warning reminder.',
      'Clearing browser site data removes LOCAL records.',
    ],
    whatItDoesNotDo: [
      'Does not replace a certified statutory accounting ERP, tax filing system, or regulated payroll processor.',
    ],
    whatToDoNext: {
      label: 'Review counterparty risk in Identity & Trust',
      division: 'identity-trust',
      subView: 'security',
    },
  },
  'markets-intelligence': {
    id: 'markets-intelligence',
    title: 'Crypto Markets, Assets & DeFi Explorer',
    capability: 'READ ONLY',
    networkOrStorage: 'Read-Only Market & Base Ecosystem Research Feed (Sample Data)',
    whatIsIt:
      'An institutional market research environment for inspecting tokens, stablecoin issuers, RWA research notes, portfolio context, and Base ecosystem DEX/DeFi pools.',
    whyItExists:
      'So users can inspect liquidity depth, top-holder concentration, and data freshness BEFORE deciding whether to experiment on Base Sepolia.',
    whenToUse:
      'Use before swapping or interacting with any asset, or when researching stablecoin backing and chain distribution.',
    whoIsItFor:
      'Analysts, treasury operators, and users learning how to evaluate on-chain liquidity and concentration risk.',
    beforeStarting: [
      'Notice the Data Source & Freshness banner at the top of every market table.',
      'All market metrics in this preview are clearly marked as illustrative sample data.',
    ],
    whatToEnter:
      'Use the search bar, category filters (L1/L2, Stablecoin, DeFi, RWA), or click any asset row to open its Asset Detail panel.',
    fieldDefinitions: [
      { field: 'Base Liquidity', meaning: 'Illustrative pool depth available on Base DEX venues; thin liquidity increases price slippage.' },
      { field: 'Top-10 Holders %', meaning: 'Share of circulating supply held by the largest 10 addresses—high values signal concentration risk.' },
      { field: 'Coverage Note', meaning: 'Explicitly discloses where market or off-chain reserve data is incomplete.' },
    ],
    actionOutcomes: [
      { action: 'Select Asset Row', outcome: 'Opens the Asset Detail view with a 7-day trend chart, holder concentration breakdown, and issuer notes.' },
      { action: 'Toggle Watchlist', outcome: 'Saves or removes the asset from your local browser Watchlist.' },
    ],
    afterCompletion:
      'Use your findings to document open questions in the Intelligence Research Workspace or inspect protocol permissions in Identity & Trust.',
    whatCanGoWrong: [
      'Assuming sample preview prices reflect live exchange quotes—always verify timestamps and live feeds before real-world decisions.',
    ],
    whatItDoesNotDo: [
      'Does not provide investment advice, execute live Base Mainnet trades, or operate a regulated exchange.',
    ],
    whatToDoNext: {
      label: 'Document findings in Intelligence Research Workspace',
      division: 'intelligence',
      subView: 'research',
    },
  },
  'identity-trust': {
    id: 'identity-trust',
    title: 'Identity, Wallet Safety & Trust Centre',
    capability: 'TESTNET',
    networkOrStorage: 'Base Sepolia Allowance Controls + Plain-Language Disclosures',
    whatIsIt:
      'Your control room for inspecting wallet connections, reviewing token spending allowances, running Approval Guard risk checks, and reading plain-language Trust & Privacy disclosures.',
    whyItExists:
      'Unlimited token approvals are one of the leading causes of Web3 wallet loss. Qryntex puts safety education, permission inspection, and honest legal boundaries front and center.',
    whenToUse:
      'Use before interacting with any smart contract, whenever you want to revoke an old testnet allowance, or when reviewing how Qryntex handles privacy and legal boundaries.',
    whoIsItFor:
      'Every user—from complete beginners learning what a token approval is, to security reviewers auditing disclosures.',
    beforeStarting: [
      'Qryntex will NEVER ask for your seed phrase, private key, or wallet password.',
      'Simulated wallet connections and Base Sepolia allowance revocations are safe to test.',
    ],
    whatToEnter:
      'Review listed token allowances, inspect their risk level (Low, Elevated, High), or search the User Guide & FAQ.',
    fieldDefinitions: [
      { field: 'Token Allowance', meaning: 'Permission granted to a smart contract allowing it to spend up to a set amount of a specific token from your wallet.' },
      { field: 'Approval Guard', meaning: 'Flags unlimited ("∞") or unverified spenders so you can revoke risky permissions before signing new actions.' },
      { field: 'Trust Boundary', meaning: 'Explicit disclosure of what Qryntex is (experimental infrastructure) and is not (bank, custodian, or audited protocol).' },
    ],
    actionOutcomes: [
      { action: 'Revoke Allowance (Base Sepolia)', outcome: 'Opens a Preflight review confirming the spender contract and sets the testnet allowance to 0.' },
      { action: 'Clear Local Browser Data', outcome: 'Deletes locally stored drafts and learning records from your browser Privacy Centre.' },
    ],
    afterCompletion:
      'Your updated allowance list reflects the revoked status immediately, and your safety check appears in Global Activity.',
    whatCanGoWrong: [
      'Revoking a permission on Base Sepolia does not affect real assets on Base Mainnet—Mainnet remains strictly read-only here.',
    ],
    whatItDoesNotDo: [
      'Does not store private keys, guarantee smart contract security audits, or provide legal/regulatory advice.',
    ],
    whatToDoNext: {
      label: 'Inspect contract evidence in Intelligence',
      division: 'intelligence',
      subView: 'evidence-graph',
    },
  },
  'intelligence-workspace': {
    id: 'intelligence-workspace',
    title: 'Research Intelligence, Evidence Graph & Testnet Lab',
    capability: 'RESEARCH',
    networkOrStorage: 'Source-Backed Research + Base Sepolia Testnet Lab',
    whatIsIt:
      'An institutional research workspace featuring project diligence, an interactive Evidence Graph, Data Quality monitoring, local Research Briefs, and a Base Sepolia Testnet Lab for QRYN test tokens.',
    whyItExists:
      'Serious Web3 research separates verified primary sources from AI summaries and flags contradictions openly instead of hiding uncertainty.',
    whenToUse:
      'Use when evaluating a Base ecosystem project, tracing entity relationships in the Evidence Graph, checking data feed freshness, or testing QRYN test tokens on Base Sepolia.',
    whoIsItFor:
      'Analysts, due-diligence teams, developers, and curious learners.',
    beforeStarting: [
      'Notice how every claim is tagged as either Source-Backed, AI Synthesis, or Open Question.',
      'In the Base Sepolia Testnet Lab, remember QRYN test tokens have zero monetary value.',
    ],
    whatToEnter:
      'Click nodes in the Evidence Graph to inspect provenance, or write a new Research Brief in the Research Workspace.',
    fieldDefinitions: [
      { field: 'Evidence Graph', meaning: 'Visual map linking projects, contracts, capital events, primary sources, and unresolved contradictions.' },
      { field: 'Confidence Indicator', meaning: 'Reflects how many independent primary sources corroborate an observation.' },
      { field: 'QRYN Test Token', meaning: 'Experimental Base Sepolia token used solely for workflow testing; no promised airdrop or monetary worth.' },
    ],
    actionOutcomes: [
      { action: 'Click Graph Node', outcome: 'Displays source citation, confidence level, and whether the claim is source-backed or AI-synthesized.' },
      { action: 'Mint Experimental QRYN (Testnet)', outcome: 'Runs a Preflight confirmation for experimental Base Sepolia test-token studio simulation.' },
    ],
    afterCompletion:
      'Saved Research Briefs remain in your local workspace so you can revisit unanswered questions anytime.',
    whatCanGoWrong: [
      'Treating an AI-synthesized summary as primary proof—always inspect the attached source reference.',
    ],
    whatItDoesNotDo: [
      'Does not issue investment ratings, guarantee project legitimacy, or deploy mainnet smart contracts.',
    ],
    whatToDoNext: {
      label: 'Complete a guided learning campaign in Community',
      division: 'community',
      subView: 'overview',
    },
  },
  'community-campaigns': {
    id: 'community-campaigns',
    title: 'Community & Testnet Learning Campaigns',
    capability: 'LOCAL',
    networkOrStorage: 'Browser Local Progress + Simulated Learning Points',
    whatIsIt:
      'A structured learning hub where users complete guided, non-financial product walkthroughs across Qryntex and track personal completion records locally.',
    whyItExists:
      'To help newcomers learn Web3 safety, procurement workflows, and evidence-based research step by step without financial pressure.',
    whenToUse:
      'Use when you want a guided tour of Qryntex capabilities or want to verify your personal learning progress.',
    whoIsItFor:
      'Newcomers, community contributors, and pilot testers exploring Base Sepolia workflows.',
    beforeStarting: [
      'Read the clear distinction: Simulated Learning Points are browser-local progress markers—not crypto tokens or money.',
    ],
    whatToEnter:
      'Select any campaign card to jump directly to its target workflow or mark a completed step.',
    fieldDefinitions: [
      { field: 'Simulated Points', meaning: 'Non-transferable local completion counters stored in your browser; they have zero monetary value.' },
      { field: 'Community Treasury (Read-Only)', meaning: 'Illustrative read-only visibility into experimental community grant allocations.' },
    ],
    actionOutcomes: [
      { action: 'Start Campaign', outcome: 'Navigates directly to the relevant Qryntex division with contextual guidance ready.' },
      { action: 'Log Completion', outcome: 'Records your completion locally in your browser.' },
    ],
    afterCompletion:
      'Your Personal Learning Dashboard updates immediately with your completed campaigns.',
    whatCanGoWrong: [
      'Expecting simulated learning points to convert into future token allocations or airdrops—Qryntex makes zero promises of rewards or monetary value.',
    ],
    whatItDoesNotDo: [
      'Does not promise future token airdrops, financial rewards, yield, or transferable blockchain assets.',
    ],
    whatToDoNext: {
      label: 'Return to Main Workspace Dashboard',
      division: 'dashboard',
    },
  },
};
