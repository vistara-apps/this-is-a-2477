import React, { useState } from 'react';
import Button from './ui/Button';
import Card from './ui/Card';
import Typography from './ui/Typography';
import Input from './ui/Input';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const BuyStablecoins = ({ user, onBack }) => {
  const [amount, setAmount] = useState('');
  const [stablecoin, setStablecoin] = useState('USDC');
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePurchase = async () => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    setLoading(true);
    try {
      await createSession();
      setPaid(true);
      // Simulate successful purchase
      setTimeout(() => {
        alert(`Successfully purchased ${amount} ${stablecoin}!`);
        setAmount('');
        setPaid(false);
      }, 2000);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (paid) {
    return (
      <div className="max-w-md mx-auto mt-16 animate-fade-in">
        <Card className="p-8 text-center">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CreditCard className="w-8 h-8 text-green-500" />
          </div>
          <Typography variant="headline" className="mb-4">
            Purchase Successful!
          </Typography>
          <Typography variant="body" className="text-textSecondary mb-6">
            Your {stablecoin} will be available in your wallet shortly.
          </Typography>
          <Button variant="primary" onClick={onBack}>
            Back to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-8 animate-fade-in">
      <div className="flex items-center mb-6">
        <Button variant="outline" size="sm" onClick={onBack} className="mr-4">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <Typography variant="headline">
          Buy Stablecoins
        </Typography>
      </div>

      <Card className="p-6 mb-6">
        <div className="space-y-6">
          <div>
            <Typography variant="caption" className="mb-2 block">
              Amount ({user.fiatCurrencyPreference})
            </Typography>
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-2xl font-semibold"
            />
          </div>

          <div>
            <Typography variant="caption" className="mb-2 block">
              Stablecoin
            </Typography>
            <select 
              value={stablecoin}
              onChange={(e) => setStablecoin(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="USDC">USDC</option>
              <option value="EURC">EURC</option>
              <option value="DAI">DAI</option>
            </select>
          </div>

          {amount && (
            <div className="bg-gray-50 p-4 rounded-md">
              <div className="flex justify-between items-center mb-2">
                <Typography variant="caption">You'll receive</Typography>
                <Typography variant="body" className="font-semibold">
                  ≈ {amount} {stablecoin}
                </Typography>
              </div>
              <div className="flex justify-between items-center">
                <Typography variant="caption">Network fee</Typography>
                <Typography variant="caption">$0.50</Typography>
              </div>
            </div>
          )}
        </div>
      </Card>

      <Button 
        variant="primary" 
        className="w-full"
        onClick={handlePurchase}
        disabled={!amount || parseFloat(amount) <= 0 || loading}
      >
        {loading ? 'Processing...' : `Buy ${stablecoin}`}
      </Button>

      <Typography variant="caption" className="text-textSecondary text-center mt-4 block">
        Powered by secure payment partners
      </Typography>
    </div>
  );
};

export default BuyStablecoins;