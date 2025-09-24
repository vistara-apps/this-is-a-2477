import React, { useState } from 'react';
import { ArrowLeft, CreditCard, CheckCircle } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import { useApp } from '../context/AppContext';

export default function BuyFlow({ onBack, user }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fiatAmount: '',
    fiatCurrency: 'USD',
    stablecoin: 'USDC',
    paymentMethod: 'card'
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const { addTransaction, setLoading } = useApp();

  const stablecoins = [
    { symbol: 'USDC', name: 'USD Coin', rate: 1.00 },
    { symbol: 'USDT', name: 'Tether USD', rate: 1.00 },
    { symbol: 'DAI', name: 'Dai Stablecoin', rate: 1.00 },
    { symbol: 'EURC', name: 'Euro Coin', rate: 0.92 }
  ];

  const paymentMethods = [
    { id: 'card', name: 'Debit/Credit Card', fee: '2.9%', icon: CreditCard },
    { id: 'bank', name: 'Bank Transfer', fee: '0.5%', icon: CreditCard },
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateReceiveAmount = () => {
    const amount = parseFloat(formData.fiatAmount) || 0;
    const selectedCoin = stablecoins.find(coin => coin.symbol === formData.stablecoin);
    const rate = selectedCoin?.rate || 1;
    const feePercentage = formData.paymentMethod === 'card' ? 0.029 : 0.005;
    const fee = amount * feePercentage;
    return ((amount - fee) * rate).toFixed(2);
  };

  const handlePurchase = async () => {
    if (!formData.fiatAmount || parseFloat(formData.fiatAmount) <= 0) return;

    setIsProcessing(true);
    setLoading(true);

    try {
      // Simulate API call to payment processor
      await new Promise(resolve => setTimeout(resolve, 2000));

      const transaction = addTransaction({
        userId: user.userId,
        fromAmount: formData.fiatAmount,
        fromCurrency: formData.fiatCurrency,
        toStablecoin: formData.stablecoin,
        toChain: 'Base',
        type: 'buy',
        fee: (parseFloat(formData.fiatAmount) * (formData.paymentMethod === 'card' ? 0.029 : 0.005)).toFixed(2),
        estimatedETA: '2-5 minutes',
        routeDetails: `${formData.paymentMethod} → ${formData.stablecoin}`,
      });

      // Simulate transaction processing
      setTimeout(() => {
        setStep(3);
        setIsProcessing(false);
      }, 1000);

    } catch (error) {
      console.error('Purchase failed:', error);
      setIsProcessing(false);
      setLoading(false);
    }
  };

  if (step === 3) {
    return (
      <div className="max-w-md mx-auto space-y-6">
        <div className="flex items-center space-x-4 mb-6">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-xl font-bold text-textPrimary">Purchase Complete</h1>
        </div>

        <Card className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-textPrimary mb-2">Success!</h3>
          <p className="text-textSecondary mb-6">
            Your purchase of ${formData.fiatAmount} {formData.fiatCurrency} is being processed.
          </p>
          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span className="text-textSecondary">You'll receive:</span>
              <span className="font-semibold">{calculateReceiveAmount()} {formData.stablecoin}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-textSecondary">Network:</span>
              <span className="font-semibold">Base</span>
            </div>
            <div className="flex justify-between">
              <span className="text-textSecondary">ETA:</span>
              <span className="font-semibold">2-5 minutes</span>
            </div>
          </div>
          <Button onClick={onBack} className="w-full">
            Return to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-xl font-bold text-textPrimary">Buy Crypto</h1>
      </div>

      {/* Progress */}
      <div className="flex items-center space-x-2 mb-6">
        <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-gray-200'}`} />
        <div className={`flex-1 h-1 ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
        <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
      </div>

      {step === 1 && (
        <div className="space-y-6">
          {/* Amount Input */}
          <Card className="p-6">
            <h3 className="font-semibold text-textPrimary mb-4">Enter Amount</h3>
            <div className="space-y-4">
              <Input
                type="number"
                placeholder="0.00"
                value={formData.fiatAmount}
                onChange={(e) => handleInputChange('fiatAmount', e.target.value)}
                className="text-2xl font-bold text-center"
              />
              <div className="text-center">
                <span className="text-lg font-semibold text-textPrimary">{formData.fiatCurrency}</span>
              </div>
            </div>
          </Card>

          {/* Stablecoin Selection */}
          <Card className="p-6">
            <h3 className="font-semibold text-textPrimary mb-4">Select Stablecoin</h3>
            <div className="grid grid-cols-2 gap-3">
              {stablecoins.map((coin) => (
                <button
                  key={coin.symbol}
                  onClick={() => handleInputChange('stablecoin', coin.symbol)}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    formData.stablecoin === coin.symbol
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <p className="font-semibold text-textPrimary">{coin.symbol}</p>
                    <p className="text-sm text-textSecondary">{coin.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Preview */}
          {formData.fiatAmount && (
            <Card className="p-6 bg-gray-50">
              <h4 className="font-medium text-textPrimary mb-3">You'll receive</h4>
              <p className="text-2xl font-bold text-primary">
                {calculateReceiveAmount()} {formData.stablecoin}
              </p>
              <p className="text-sm text-textSecondary mt-1">on Base Network</p>
            </Card>
          )}

          <Button 
            onClick={() => setStep(2)} 
            disabled={!formData.fiatAmount || parseFloat(formData.fiatAmount) <= 0}
            className="w-full"
          >
            Continue
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          {/* Payment Method */}
          <Card className="p-6">
            <h3 className="font-semibold text-textPrimary mb-4">Payment Method</h3>
            <div className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => handleInputChange('paymentMethod', method.id)}
                    className={`w-full p-4 rounded-lg border-2 transition-colors ${
                      formData.paymentMethod === method.id
                        ? 'border-primary bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Icon className="w-5 h-5 text-textSecondary" />
                        <span className="font-medium text-textPrimary">{method.name}</span>
                      </div>
                      <span className="text-sm text-textSecondary">Fee: {method.fee}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Summary */}
          <Card className="p-6">
            <h3 className="font-semibold text-textPrimary mb-4">Order Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-textSecondary">Amount</span>
                <span className="font-medium">${formData.fiatAmount} {formData.fiatCurrency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary">Fee</span>
                <span className="font-medium">
                  ${(parseFloat(formData.fiatAmount) * (formData.paymentMethod === 'card' ? 0.029 : 0.005)).toFixed(2)}
                </span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-textPrimary">You'll receive</span>
                  <span className="font-bold text-primary">{calculateReceiveAmount()} {formData.stablecoin}</span>
                </div>
              </div>
            </div>
          </Card>

          <Button 
            onClick={handlePurchase} 
            disabled={isProcessing}
            className="w-full"
          >
            {isProcessing ? 'Processing...' : 'Complete Purchase'}
          </Button>
        </div>
      )}
    </div>
  );
}