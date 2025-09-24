import React from 'react';
import { CreditCard, Send, TrendingUp, History, Plus } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import { useApp } from '../context/AppContext';

export default function Dashboard({ onNavigate, user }) {
  const { transactions } = useApp();
  
  // Mock wallet balance
  const walletBalance = 1250.00;
  const recentTransactions = transactions.slice(0, 3);

  const quickActions = [
    {
      id: 'buy',
      title: 'Buy Crypto',
      description: 'Purchase stablecoins with fiat',
      icon: CreditCard,
      color: 'bg-green-100 text-green-600',
      onClick: () => onNavigate('buy')
    },
    {
      id: 'send',
      title: 'Send',
      description: 'Transfer stablecoins anywhere',
      icon: Send,
      color: 'bg-blue-100 text-blue-600',
      onClick: () => onNavigate('send')
    },
    {
      id: 'history',
      title: 'History',
      description: 'View all transactions',
      icon: History,
      color: 'bg-purple-100 text-purple-600',
      onClick: () => onNavigate('history')
    }
  ];

  return (
    <div className="space-y-6 pb-20 md:pb-6">
      {/* Welcome Header */}
      <div className="text-center md:text-left">
        <h2 className="text-2xl font-bold text-textPrimary mb-2">
          Welcome back!
        </h2>
        <p className="text-textSecondary">
          Wallet: {user?.walletAddress ? `${user.walletAddress.slice(0, 6)}...${user.walletAddress.slice(-4)}` : 'Not connected'}
        </p>
      </div>

      {/* Balance Card */}
      <Card className="p-6 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium opacity-90">Total Balance</h3>
          <TrendingUp className="w-5 h-5 opacity-75" />
        </div>
        <div className="space-y-2">
          <p className="text-3xl font-bold">${walletBalance.toLocaleString()}</p>
          <p className="text-sm opacity-75">≈ {walletBalance.toFixed(2)} USDC</p>
        </div>
      </Card>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold text-textPrimary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Card 
                key={action.id} 
                className="p-6 cursor-pointer hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
                onClick={action.onClick}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${action.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-textPrimary mb-1">{action.title}</h4>
                    <p className="text-sm text-textSecondary">{action.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-textPrimary">Recent Transactions</h3>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onNavigate('history')}
          >
            View All
          </Button>
        </div>
        
        {recentTransactions.length > 0 ? (
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <Card key={transaction.transactionId} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      transaction.type === 'buy' ? 'bg-green-100' : 'bg-blue-100'
                    }`}>
                      {transaction.type === 'buy' ? (
                        <Plus className="w-5 h-5 text-green-600" />
                      ) : (
                        <Send className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-textPrimary">
                        {transaction.type === 'buy' ? 'Bought' : 'Sent'} {transaction.toStablecoin || transaction.fromCurrency}
                      </p>
                      <p className="text-sm text-textSecondary">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-textPrimary">
                      {transaction.type === 'buy' ? '+' : '-'}${transaction.fromAmount}
                    </p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                      transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {transaction.status}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <History className="w-8 h-8 text-gray-400" />
            </div>
            <h4 className="font-medium text-textPrimary mb-2">No transactions yet</h4>
            <p className="text-textSecondary text-sm mb-4">
              Start by buying your first stablecoins or receiving a transfer
            </p>
            <Button onClick={() => onNavigate('buy')}>
              Buy Crypto
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}