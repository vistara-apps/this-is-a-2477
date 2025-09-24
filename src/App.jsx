import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import AppShell from './components/AppShell';
import OnboardingFlow from './components/OnboardingFlow';
import Dashboard from './components/Dashboard';
import BuyStablecoins from './components/BuyStablecoins';
import SendStablecoins from './components/SendStablecoins';
import TransactionHistory from './components/TransactionHistory';
import { useAccount } from 'wagmi';

function App() {
  const [currentView, setCurrentView] = useState('onboarding');
  const [user, setUser] = useState(null);
  const { isConnected } = useAccount();

  const handleOnboardingComplete = (userData) => {
    setUser(userData);
    setCurrentView('dashboard');
  };

  const renderContent = () => {
    if (!isConnected || !user) {
      return <OnboardingFlow onComplete={handleOnboardingComplete} />;
    }

    switch (currentView) {
      case 'buy':
        return <BuyStablecoins user={user} onBack={() => setCurrentView('dashboard')} />;
      case 'send':
        return <SendStablecoins user={user} onBack={() => setCurrentView('dashboard')} />;
      case 'history':
        return <TransactionHistory user={user} onBack={() => setCurrentView('dashboard')} />;
      default:
        return <Dashboard user={user} onNavigate={setCurrentView} />;
    }
  };

  return (
    <AppShell>
      {renderContent()}
    </AppShell>
  );
}

export default App;