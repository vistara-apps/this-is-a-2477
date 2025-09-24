import React from 'react';
import { Smartphone, Shield, Zap } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Button from './ui/Button';
import Card from './ui/Card';

export default function WalletOnboarding({ onSuccess }) {
  const features = [
    {
      icon: Smartphone,
      title: 'Passkey Security',
      description: 'Use Face ID, Touch ID, or Windows Hello - no seed phrases needed'
    },
    {
      icon: Shield,
      title: 'Non-Custodial',
      description: 'Your wallet, your keys. We never have access to your funds'
    },
    {
      icon: Zap,
      title: 'Instant Access',
      description: 'Start buying and sending stablecoins in seconds'
    }
  ];

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <div className="text-center pt-12 pb-8 px-6">
        <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-6">
          <span className="text-white font-bold text-2xl">PP</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-textPrimary mb-3">
          Welcome to PasskeyPay
        </h1>
        <p className="text-lg text-textSecondary max-w-md mx-auto">
          Onramp to Stablecoins, Effortlessly.
        </p>
      </div>

      {/* Features */}
      <div className="flex-1 px-6 pb-8">
        <div className="space-y-4 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-textPrimary mb-2">{feature.title}</h3>
                    <p className="text-textSecondary text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="space-y-4">
          <div className="flex justify-center">
            <ConnectButton />
          </div>
          <p className="text-center text-sm text-textSecondary">
            Secure wallet creation using your device's built-in authentication
          </p>
        </div>
      </div>

      {/* Visual Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-8 w-32 h-32 bg-accent/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-40 left-8 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
      </div>
    </div>
  );
}