export const TRANSLATIONS = {
  en: {
    testnetBanner: 'TESTNET: test funds only, no real value.',
    moneyAccount: 'Money Account',
    smartAccountTag: 'Non-Custodial Smart Account · Gas Sponsored',
    totalBalanceInr: 'Total Test Balance (INR Equiv.)',
    quickActions: 'Quick Actions',
    send: 'Send',
    receive: 'Receive',
    pay: 'Pay',
    save: 'Save',
    swap: 'Swap',
    work: 'Work',
    faucet: 'Test Faucet',
    recentActivity: 'Recent Activity',
    viewOnExplorer: 'View on Explorer',
    gasSponsored: 'Sponsored',
    spendingLimit: 'Daily Spending Limit',
    resetDemo: 'Reset Demo Data',
    terms: 'Terms',
    privacy: 'Privacy',
    riskDisclosure: 'Risk Disclosure',
    onboardingWelcome: 'Welcome to',
    claimUsername: 'Claim Username',
    humanVerification: 'Human Verification Score',
    searchPlaceholder: 'Search 22+ modules, campaign tracks, or @handles...',
    navGroups: {
      core: 'Money & Payments',
      work: 'Work, Teams & Commerce',
      markets: 'Markets, DEX & Assets',
      finance: 'Credit, Circles & Tax',
      ecosystem: 'Campaign & Explorer',
      system: 'Guides & Settings',
    },
  },
} as const;

export function getCopy() {
  return TRANSLATIONS.en;
}
