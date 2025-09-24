import React from 'react';
import Card from './Card';
import Typography from './Typography';
import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle } from 'lucide-react';

const TransactionListItem = ({ transaction }) => {
  const getStatusIcon = () => {
    switch (transaction.status) {
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getTypeIcon = () => {
    return transaction.type === 'buy' 
      ? <ArrowDownLeft className="w-5 h-5 text-primary" />
      : <ArrowUpRight className="w-5 h-5 text-accent" />;
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className="p-4">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
          {getTypeIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center mb-1">
            <Typography variant="headline" className="text-sm">
              {transaction.type === 'buy' ? 'Purchased' : 'Sent'} {transaction.currency}
            </Typography>
            <div className="flex items-center space-x-2">
              {getStatusIcon()}
              <Typography variant="body" className="font-semibold">
                {transaction.amount}
              </Typography>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <Typography variant="caption">
              {formatTimestamp(transaction.timestamp)}
            </Typography>
            <Typography variant="caption">
              Fee: ${transaction.fee}
            </Typography>
          </div>
          
          {transaction.recipient && (
            <Typography variant="caption" className="mt-1">
              To: {transaction.recipient}...
            </Typography>
          )}
        </div>
      </div>
    </Card>
  );
};

export default TransactionListItem;