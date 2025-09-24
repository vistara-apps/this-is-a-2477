import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Button from './ui/Button';
import Card from './ui/Card';
import Typography from './ui/Typography';
import { Fingerprint, Shield, Zap } from 'lucide-react';

const OnboardingFlow = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [fiatCurrency, setFiatCurrency] = useState('USD');
  const { isConnected, address } = useAccount();

  const handleGetStarted = () => {
    setStep(2);
  };

  const handleWalletCreated = () => {
    setStep(3);
  };

  const handlePreferencesSet = () => {
    const userData = {
      userId: address,
      passkeyIdentifier: 'device-passkey-' + Date.now(),
      linkedEmail: '',
      fiatCurrencyPreference: fiatCurrency,
      createdAt: new Date().toISOString(),
      walletAddress: address
    };
    onComplete(userData);
  };

  if (step === 1) {
    return (
      <div className="max-w-md mx-auto mt-16 animate-fade-in">
        <div className="text-center mb-8">
          <Typography variant="display" className="text-primary mb-4">
            PasskeyPay
          </Typography>
          <Typography variant="body" className="text-textSecondary">
            Onramp to Stablecoins, Effortlessly.
          </Typography>
        </div>

        <Card className="p-8 mb-6">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Fingerprint className="w-6 h-6 text-primary" />
              </div>
              <div>
                <Typography variant="headline" className="text-sm mb-1">
                  Passkey Security
                </Typography>
                <Typography variant="caption">
                  Use Face ID, Touch ID, or Windows Hello
                </Typography>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <div>
                <Typography variant="headline" className="text-sm mb-1">
                  Smart Wallet
                </Typography>
                <Typography variant="caption">
                  No seed phrases, powered by Base AA
                </Typography>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <Typography variant="headline" className="text-sm mb-1">
                  Instant Transfers
                </Typography>
                <Typography variant="caption">
                  Cross-chain stablecoin transactions
                </Typography>
              </div>
            </div>
          </div>

          <Button 
            variant="primary" 
            className="w-full mt-8"
            onClick={handleGetStarted}
          >
            Get Started
          </Button>
        </Card>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="max-w-md mx-auto mt-16 animate-slide-up">
        <div className="text-center mb-8">
          <Typography variant="headline" className="mb-4">
            Create Your Smart Wallet
          </Typography>
          <Typography variant="body" className="text-textSecondary">
            Connect using your device's passkey authentication
          </Typography>
        </div>

        <Card className="p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Fingerprint className="w-8 h-8 text-primary" />
            </div>
            
            <div className="mb-6">
              <ConnectButton />
            </div>

            {isConnected && (
              <div className="mt-4">
                <Typography variant="caption" className="text-green-600 mb-4 block">
                  ✓ Smart wallet created successfully!
                </Typography>
                <Button 
                  variant="primary" 
                  className="w-full"
                  onClick={handleWalletCreated}
                >
                  Continue
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="max-w-md mx-auto mt-16 animate-slide-up">
        <div className="text-center mb-8">
          <Typography variant="headline" className="mb-4">
            Set Your Preferences
          </Typography>
          <Typography variant="body" className="text-textSecondary">
            Choose your preferred fiat currency
          </Typography>
        </div>

        <Card className="p-8">
          <div className="space-y-4">
            <label className="block">
              <Typography variant="caption" className="mb-2 block">
                Fiat Currency
              </Typography>
              <select 
                value={fiatCurrency}
                onChange={(e) => setFiatCurrency(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="CAD">CAD (C$)</option>
              </select>
            </label>

            <Button 
              variant="primary" 
              className="w-full mt-6"
              onClick={handlePreferencesSet}
            >
              Complete Setup
            </Button>
          </div>
        </Card>
      </div>
    );
  }
};

export default OnboardingFlow;