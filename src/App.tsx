import React, { useEffect, useState } from 'react';
import { LedgerTx } from './types/onchainone';
import { useOnChainOneStore } from './store/useOnChainOneStore';
import { AppShell } from './components/layout/AppShell';
import { TxReceiptModal } from './components/ui/SharedPrimitives';
import {
  OnboardingIdentityView,
  TestnetFaucetView,
} from './components/modules/OnboardingFaucetModule';
import { HomeLandingModule } from './components/modules/HomeLandingModule';
import { HomeMoneyModule } from './components/modules/HomeMoneyModule';
import { AdminControlCenterModule } from './components/modules/AdminControlCenterModule';
import { SendPayModule } from './components/modules/SendPayModule';
import { FreelancerEscrowModule } from './components/modules/FreelancerEscrowModule';
import {
  PayrollModule,
  TreasuryModule,
} from './components/modules/PayrollTreasuryModule';
import { MerchantGatewayModule } from './components/modules/MerchantGatewayModule';
import { RemittanceModule } from './components/modules/RemittanceModule';
import {
  DexModule,
  MarketsExplorerModule,
} from './components/modules/DexMarketsModule';
import {
  PaperTradingModule,
  SupplyChainModule,
} from './components/modules/PaperAndSupplyModule';
import {
  IndiaTaxToolModule,
  ReputationCreditModule,
  SavingsCirclesModule,
} from './components/modules/CreditCirclesTaxModule';
import {
  MockExplorerModule,
  OcoTokenModule,
  QuestsReferralsModule,
  TransparencyModule,
} from './components/modules/EcosystemExplorerModule';
import {
  LearnHelpModule,
  LegalDocView,
  SettingsDeveloperModule,
} from './components/modules/SupportAdminLegalModule';

export default function App() {
  const { activeRoute, darkMode, navigate } = useOnChainOneStore();
  const [receiptTx, setReceiptTx] = useState<LedgerTx | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    const syncFromPath = () => {
      if (window.location.pathname === '/admin') {
        navigate('admin');
      }
    };
    syncFromPath();
    window.addEventListener('popstate', syncFromPath);
    return () => window.removeEventListener('popstate', syncFromPath);
  }, [navigate]);

  const renderRoute = () => {
    switch (activeRoute) {
      case 'onboarding':
        return <OnboardingIdentityView />;
      case 'faucet':
        return <TestnetFaucetView />;
      case 'home':
        return <HomeLandingModule />;
      case 'money-account':
        return <HomeMoneyModule onOpenReceipt={setReceiptTx} />;
      case 'send-pay':
        return <SendPayModule />;
      case 'freelancer':
        return <FreelancerEscrowModule />;
      case 'payroll':
        return <PayrollModule />;
      case 'merchant':
        return <MerchantGatewayModule />;
      case 'remittance':
        return <RemittanceModule />;
      case 'dex':
        return <DexModule />;
      case 'markets':
        return <MarketsExplorerModule />;
      case 'paper-trading':
        return <PaperTradingModule />;
      case 'treasury':
        return <TreasuryModule />;
      case 'supply-chain':
        return <SupplyChainModule />;
      case 'reputation':
        return <ReputationCreditModule />;
      case 'savings-circles':
        return <SavingsCirclesModule />;
      case 'tax':
        return <IndiaTaxToolModule />;
      case 'quests':
        return <QuestsReferralsModule />;
      case 'transparency':
        return <TransparencyModule />;
      case 'oco-token':
        return <OcoTokenModule />;
      case 'explorer':
        return <MockExplorerModule onOpenReceipt={setReceiptTx} />;
      case 'learn':
        return <LearnHelpModule />;
      case 'settings':
        return <SettingsDeveloperModule />;
      case 'admin':
        return <AdminControlCenterModule />;
      case 'terms':
        return <LegalDocView kind="terms" />;
      case 'privacy':
        return <LegalDocView kind="privacy" />;
      case 'risk':
        return <LegalDocView kind="risk" />;
      default:
        return <HomeLandingModule />;
    }
  };

  return (
    <AppShell>
      {renderRoute()}
      <TxReceiptModal
        tx={receiptTx}
        onClose={() => setReceiptTx(null)}
        onViewExplorer={(txHash) => navigate('explorer', txHash)}
      />
    </AppShell>
  );
}
