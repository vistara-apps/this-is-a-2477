import React from 'react';
import Button from './ui/Button';
import Card from './ui/Card';
import Typography from './ui/Typography';
import TransactionListItem from './ui/TransactionListItem';
import { ArrowLeft } from 'lucide-react';

const TransactionHistory = ({ user, onBack }) => {
  // Mock transaction data
  const transactions = [
    {
      id: '1',
      type: 'buy',
      amount: '100.00',
      currency: 'USDC',
      status: 'success',
      timestamp: '2024-01-15T10:30:00Z',
      fee: '0.50'
    },
    {
      id: '2',
      type: 'send',
      amount: '25.00',
      currency: 'USDC',
      status: 'pending',
      timestamp: '2024-01-15T09:15:00Z',
      fee: '0.25',
      recipient: '0x742d35Cc6634C0532925a3b8D8'
    },
    {
      id: '3',
      type: 'buy',
      amount: '50.00',
      currency: 'DAI',
      status: 'failed',
      timestamp: '2024-01-14T16:45:00Z',
      fee: '0.75'
    }
  ];

  return (
    <div className="max-w-md mx-auto mt-8 animate-fade-in">
      <div className="flex items-center mb-6">
        <Button variant="outline" size="sm" onClick={onBack} className="mr-4">
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <Typography variant="headline">
          Transaction History
        </Typography>
      </div>

      {transactions.length === 0 ? (
        <Card className="p-8 text-center">
          <Typography variant="body" className="text-textSecondary">
            No transactions yet. Start by buying some stablecoins!
          </Typography>
          <Button variant="primary" className="mt-4" onClick={onBack}>
            Get Started
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <TransactionListItem
              key={transaction.id}
              transaction={transaction}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;