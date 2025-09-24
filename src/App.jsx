import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import AppShell from './components/AppShell';
import WalletOnboarding from './components/WalletOnboarding';
import Dashboard from './components/Dashboard';
import BuyFlow from './components/BuyFlow';
import SendFlow from './components/SendFlow';
import TransactionHistory from './components/TransactionHistory';
import { useWalletClient } from 'wagmi';

function App() {
  const [currentView, setCurrentView] = useState('onboarding');
  const [user, setUser] = useState(null);
  const { data: walletClient } = useWalletClient();

  // Check if user is connected
  React.useEffect(() => {
    if (walletClient?.account) {
      setUser({
        userId: walletClient.account.address,
        walletAddress: walletClient.account.address,
        fiatCurrencyPreference: 'USD',
        createdAt: new Date().toISOString()
      });
      setCurrentView('dashboard');
    } else {
      setCurrentView('onboarding');
    }
  }, [walletClient]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'onboarding':
        return <WalletOnboarding onSuccess={() => setCurrentView('dashboard')} />;
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} user={user} />;
      case 'buy':
        return <BuyFlow onBack={() => setCurrentView('dashboard')} user={user} />;
      case 'send':
        return <SendFlow onBack={() => setCurrentView('dashboard')} user={user} />;
      case 'history':
        return <TransactionHistory onBack={() => setCurrentView('dashboard')} user={user} />;
      default:
        return <Dashboard onNavigate={setCurrentView} user={user} />;
    }
  };

  return (
    <AppProvider>
      <AppShell currentView={currentView} onNavigate={setCurrentView} user={user}>
        {renderCurrentView()}
      </AppShell>
    </AppProvider>
  );
}

export default App;