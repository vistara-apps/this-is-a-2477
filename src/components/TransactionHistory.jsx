import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, ExternalLink, Copy, CheckCircle } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import { useApp } from '../context/AppContext';

export default function TransactionHistory({ onBack, user }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [copiedTx, setCopiedTx] = useState(null);
  const { transactions } = useApp();

  const statusFilters = [
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' },
    { value: 'failed', label: 'Failed' },
  ];

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.fromCurrency.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (tx.toStablecoin && tx.toStablecoin.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterStatus === 'all' || tx.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const copyToClipboard = (text, txId) => {
    navigator.clipboard.writeText(text);
    setCopiedTx(txId);
    setTimeout(() => setCopiedTx(null), 2000);
  };

  const getStatusBadge = (status) => {
    const variants = {
      pending: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      confirmed: 'bg-blue-100 text-blue-800',
      failed: 'bg-red-100 text-red-800'
    };
    
    return `text-xs px-3 py-1 rounded-full font-medium ${variants[status] || variants.pending}`;
  };

  const getTransactionIcon = (type) => {
    return type === 'buy' ? '↓' : '↑';
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-xl font-bold text-textPrimary">Transaction History</h1>
      </div>

      {/* Search and Filters */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary" />
            <Input
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center space-x-2 overflow-x-auto">
            <Filter className="w-5 h-5 text-textSecondary flex-shrink-0" />
            {statusFilters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setFilterStatus(filter.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  filterStatus === filter.value
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Transaction List */}
      <div className="space-y-4">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <Card key={transaction.transactionId} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold ${
                    transaction.type === 'buy' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {getTransactionIcon(transaction.type)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-textPrimary">
                      {transaction.type === 'buy' ? 'Purchase' : 'Transfer'}
                    </h4>
                    <p className="text-sm text-textSecondary">
                      {new Date(transaction.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <span className={getStatusBadge(transaction.status)}>
                  {transaction.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-textSecondary">Amount</p>
                  <p className="font-semibold text-textPrimary">
                    {transaction.fromAmount} {transaction.fromCurrency}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-textSecondary">
                    {transaction.type === 'buy' ? 'Received' : 'Sent'}
                  </p>
                  <p className="font-semibold text-textPrimary">
                    {transaction.toStablecoin || transaction.fromCurrency}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-textSecondary">Network</p>
                  <p className="font-semibold text-textPrimary">
                    {transaction.toChain || 'Base'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-textSecondary">Fee</p>
                  <p className="font-semibold text-textPrimary">
                    ${transaction.fee}
                  </p>
                </div>
              </div>

              {/* Transaction ID */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-textSecondary">Transaction ID</p>
                    <p className="font-mono text-sm text-textPrimary">
                      {transaction.transactionId}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => copyToClipboard(transaction.transactionId, transaction.transactionId)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      {copiedTx === transaction.transactionId ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-textSecondary" />
                      )}
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <ExternalLink className="w-4 h-4 text-textSecondary" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Route Details */}
              {transaction.routeDetails && (
                <div className="mt-3 pt-3 border-t">
                  <p className="text-sm text-textSecondary">Route</p>
                  <p className="text-sm font-medium text-textPrimary">
                    {transaction.routeDetails}
                  </p>
                </div>
              )}
            </Card>
          ))
        ) : (
          <Card className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h4 className="font-medium text-textPrimary mb-2">No transactions found</h4>
            <p className="text-textSecondary text-sm">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Start by making your first transaction'
              }
            </p>
          </Card>
        )}
      </div>

      {/* Load More */}
      {filteredTransactions.length > 0 && (
        <div className="text-center">
          <Button variant="outline">
            Load More Transactions
          </Button>
        </div>
      )}
    </div>
  );
}