import React, { useState } from 'react';
import Button from './ui/Button';
import Card from './ui/Card';
import Typography from './ui/Typography';
import Input from './ui/Input';
import QuoteOption from './ui/QuoteOption';
import { ArrowLeft, Send } from 'lucide-react';

const SendStablecoins = ({ user, onBack }) => {
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [selectedChain, setSelectedChain] = useState('polygon');
  const [quotes, setQuotes] = useState([]);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchQuotes = () => {
    setLoading(true);
    // Simulate fetching quotes from different routes
    setTimeout(() => {
      const mockQuotes = [
        {
          id: 1,
          provider: 'Uniswap V3',
          route: 'Base → Polygon',
          fee: '$0.25',
          rate: '1.00',
          eta: '2-3 min',
          selected: false
        },
        {
          id: 2,
          provider: '0x Protocol',
          route: 'Base → Polygon',
          fee: '$0.30',
          rate: '0.999',
          eta: '1-2 min',
          selected: false
        },
        {
          id: 3,
          provider: 'Hop Protocol',
          route: 'Base → Polygon',
          fee: '$0.45',
          rate: '0.998',
          eta: '5-10 min',
          selected: false
        }
      ];
      setQuotes(mockQuotes);
      setSelectedQuote(mockQuotes[0]);
      setLoading(false);
    }, 1000);
  };

  const handleSend = () => {
    if (!amount || !recipient || !selectedQuote) return;
    
    // Simulate transaction
    alert(`Sending ${amount} USDC to ${recipient.slice(0, 6)}...${recipient.slice(-4)} via ${selectedQuote.provider}`);
    setAmount('');
    setRecipient('');
    setQuotes([]);
    setSelectedQuote(null);
  };

  return (
    <div className="max-w-md mx-auto mt-8 animate-fade-in">
      <div className="flex items-center mb-6">
        <Button variant="outline" size="sm" onClick={onBack} className="mr-4">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <Typography variant="headline">
          Send Stablecoins
        </Typography>
      </div>

      <Card className="p-6 mb-6">
        <div className="space-y-6">
          <div>
            <Typography variant="caption" className="mb-2 block">
              Amount (USDC)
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
              Recipient Address
            </Typography>
            <Input
              type="text"
              placeholder="0x..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />
          </div>

          <div>
            <Typography variant="caption" className="mb-2 block">
              Target Chain
            </Typography>
            <select 
              value={selectedChain}
              onChange={(e) => setSelectedChain(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="polygon">Polygon</option>
              <option value="arbitrum">Arbitrum</option>
              <option value="optimism">Optimism</option>
              <option value="base">Base</option>
            </select>
          </div>

          {amount && recipient && (
            <Button 
              variant="outline" 
              className="w-full"
              onClick={fetchQuotes}
              disabled={loading}
            >
              {loading ? 'Finding best routes...' : 'Get Quotes'}
            </Button>
          )}
        </div>
      </Card>

      {quotes.length > 0 && (
        <Card className="p-6 mb-6">
          <Typography variant="headline" className="mb-4 text-sm">
            Select Route
          </Typography>
          <div className="space-y-3">
            {quotes.map((quote) => (
              <QuoteOption
                key={quote.id}
                quote={quote}
                selected={selectedQuote?.id === quote.id}
                onSelect={() => setSelectedQuote(quote)}
              />
            ))}
          </div>
        </Card>
      )}

      {selectedQuote && (
        <Button 
          variant="primary" 
          className="w-full"
          onClick={handleSend}
        >
          <Send className="w-4 h-4 mr-2" />
          Send {amount} USDC
        </Button>
      )}
    </div>
  );
};

export default SendStablecoins;