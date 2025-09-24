import React, { useState } from 'react';
import { ArrowLeft, Send, CheckCircle } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import { useApp } from '../context/AppContext';

export default function SendFlow({ onBack, user }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    amount: '',
    stablecoin: 'USDC',
    recipient: '',
    targetChain: 'Base',
    memo: ''
  });
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { quotes, setQuotes, addTransaction, setLoading } = useApp();

  const stablecoins = [
    { symbol: 'USDC', balance: 1250.00 },
    { symbol: 'USDT', balance: 0 },
    { symbol: 'DAI', balance: 0 },
  ];

  const chains = [
    { id: 'base', name: 'Base', fee: '$0.02' },
    { id: 'polygon', name: 'Polygon', fee: '$0.01' },
    { id: 'ethereum', name: 'Ethereum', fee: '$12.50' },
    { id: 'arbitrum', name: 'Arbitrum', fee: '$0.80' },
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const fetchQuotes = async () => {
    if (!formData.amount || !formData.recipient) return;
    
    setLoading(true);
    
    // Simulate API call to DEX aggregators
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockQuotes = [
      {
        quoteId: 'quote_1',
        provider: 'Uniswap V3',
        route: `${formData.stablecoin} → ${formData.targetChain}`,
        fee: '$1.20',
        rate: 0.999,
        eta: '~2 minutes',
        gasFee: '$0.80'
      },
      {
        quoteId: 'quote_2',
        provider: 'Curve',
        route: `${formData.stablecoin} → ${formData.targetChain}`,
        fee: '$0.95',
        rate: 0.9995,
        eta: '~3 minutes',
        gasFee: '$0.75'
      },
      {
        quoteId: 'quote_3',
        provider: 'Balancer',
        route: `${formData.stablecoin} → ${formData.targetChain}`,
        fee: '$1.45',
        rate: 0.998,
        eta: '~1 minute',
        gasFee: '$1.20'
      }
    ];
    
    setQuotes(mockQuotes);
    setStep(2);
  };

  const handleSend = async () => {
    if (!selectedQuote) return;

    setIsProcessing(true);
    setLoading(true);

    try {
      // Simulate transaction execution
      await new Promise(resolve => setTimeout(resolve, 2000));

      const transaction = addTransaction({
        userId: user.userId,
        fromAmount: formData.amount,
        fromCurrency: formData.stablecoin,
        toStablecoin: formData.stablecoin,
        toChain: formData.targetChain,
        type: 'send',
        recipient: formData.recipient,
        fee: selectedQuote.fee,
        estimatedETA: selectedQuote.eta,
        routeDetails: selectedQuote.route,
      });

      setTimeout(() => {
        setStep(3);
        setIsProcessing(false);
      }, 1000);

    } catch (error) {
      console.error('Send failed:', error);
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
          <h1 className="text-xl font-bold text-textPrimary">Transfer Complete</h1>
        </div>

        <Card className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-textPrimary mb-2">Sent Successfully!</h3>
          <p className="text-textSecondary mb-6">
            Your transfer of {formData.amount} {formData.stablecoin} is being processed.
          </p>
          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span className="text-textSecondary">To:</span>
              <span className="font-semibold">{`${formData.recipient.slice(0, 6)}...${formData.recipient.slice(-4)}`}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-textSecondary">Network:</span>
              <span className="font-semibold">{formData.targetChain}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-textSecondary">ETA:</span>
              <span className="font-semibold">{selectedQuote?.eta}</span>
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
        <h1 className="text-xl font-bold text-textPrimary">Send Crypto</h1>
      </div>

      {/* Progress */}
      <div className="flex items-center space-x-2 mb-6">
        <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-primary' : 'bg-gray-200'}`} />
        <div className={`flex-1 h-1 ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
        <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
      </div>

      {step === 1 && (
        <div className="space-y-6">
          {/* Asset Selection */}
          <Card className="p-6">
            <h3 className="font-semibold text-textPrimary mb-4">Select Asset</h3>
            <div className="space-y-3">
              {stablecoins.map((coin) => (
                <button
                  key={coin.symbol}
                  onClick={() => handleInputChange('stablecoin', coin.symbol)}
                  disabled={coin.balance === 0}
                  className={`w-full p-4 rounded-lg border-2 transition-colors ${
                    formData.stablecoin === coin.symbol
                      ? 'border-primary bg-blue-50'
                      : coin.balance > 0 
                        ? 'border-gray-200 hover:border-gray-300'
                        : 'border-gray-100 bg-gray-50 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-textPrimary">{coin.symbol}</span>
                    <span className="text-textSecondary">
                      {coin.balance > 0 ? `${coin.balance.toFixed(2)}` : 'No balance'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Amount Input */}
          <Card className="p-6">
            <h3 className="font-semibold text-textPrimary mb-4">Amount</h3>
            <Input
              type="number"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => handleInputChange('amount', e.target.value)}
              className="text-2xl font-bold text-center mb-2"
            />
            <div className="text-center">
              <span className="text-lg font-semibold text-textPrimary">{formData.stablecoin}</span>
            </div>
            <div className="mt-2 text-center">
              <span className="text-sm text-textSecondary">
                Available: {stablecoins.find(c => c.symbol === formData.stablecoin)?.balance.toFixed(2) || '0.00'}
              </span>
            </div>
          </Card>

          {/* Recipient */}
          <Card className="p-6">
            <h3 className="font-semibold text-textPrimary mb-4">Recipient Address</h3>
            <Input
              placeholder="0x... or ENS name"
              value={formData.recipient}
              onChange={(e) => handleInputChange('recipient', e.target.value)}
            />
          </Card>

          {/* Target Chain */}
          <Card className="p-6">
            <h3 className="font-semibold text-textPrimary mb-4">Target Network</h3>
            <div className="grid grid-cols-2 gap-3">
              {chains.map((chain) => (
                <button
                  key={chain.id}
                  onClick={() => handleInputChange('targetChain', chain.name)}
                  className={`p-3 rounded-lg border-2 transition-colors ${
                    formData.targetChain === chain.name
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <p className="font-medium text-textPrimary">{chain.name}</p>
                    <p className="text-xs text-textSecondary">{chain.fee}</p>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <Button 
            onClick={fetchQuotes}
            disabled={!formData.amount || !formData.recipient || parseFloat(formData.amount) <= 0}
            className="w-full"
          >
            Get Quotes
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-textPrimary mb-4">Choose Best Route</h3>
            <div className="space-y-3">
              {quotes.map((quote, index) => (
                <button
                  key={quote.quoteId}
                  onClick={() => setSelectedQuote(quote)}
                  className={`w-full p-4 rounded-lg border-2 transition-colors ${
                    selectedQuote?.quoteId === quote.quoteId
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-textPrimary">{quote.provider}</span>
                    <span className="text-sm text-green-600 font-medium">{quote.eta}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-textSecondary">Fee: {quote.fee}</span>
                    <span className="text-textSecondary">Rate: {quote.rate}</span>
                  </div>
                  {index === 0 && (
                    <div className="mt-2">
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        Best Rate
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </Card>

          {selectedQuote && (
            <Card className="p-6">
              <h4 className="font-medium text-textPrimary mb-3">Transaction Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-textSecondary">Amount</span>
                  <span className="font-medium">{formData.amount} {formData.stablecoin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textSecondary">Network Fee</span>
                  <span className="font-medium">{selectedQuote.fee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-textSecondary">ETA</span>
                  <span className="font-medium">{selectedQuote.eta}</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between">
                    <span className="font-semibold text-textPrimary">Recipient receives</span>
                    <span className="font-bold text-primary">
                      {(parseFloat(formData.amount) * selectedQuote.rate).toFixed(4)} {formData.stablecoin}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          )}

          <Button 
            onClick={handleSend}
            disabled={!selectedQuote || isProcessing}
            className="w-full"
          >
            {isProcessing ? 'Sending...' : 'Send Transaction'}
          </Button>
        </div>
      )}
    </div>
  );
}