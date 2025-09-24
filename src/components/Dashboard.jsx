import React from 'react';
import Button from './ui/Button';
import Card from './ui/Card';
import Typography from './ui/Typography';
import { ArrowUpRight, ArrowDownLeft, History, DollarSign } from 'lucide-react';

const Dashboard = ({ user, onNavigate }) => {
  return (
    <div className="max-w-md mx-auto mt-8 animate-fade-in">
      <div className="text-center mb-8">
        <Typography variant="headline" className="mb-2">
          Welcome back!
        </Typography>
        <Typography variant="caption" className="text-textSecondary">
          {user.walletAddress.slice(0, 6)}...{user.walletAddress.slice(-4)}
        </Typography>
      </div>

      {/* Balance Card */}
      <Card className="p-6 mb-6">
        <div className="text-center">
          <Typography variant="caption" className="text-textSecondary mb-2">
            Total Balance
          </Typography>
          <Typography variant="display" className="text-2xl mb-4">
            $0.00 {user.fiatCurrencyPreference}
          </Typography>
          <Typography variant="caption" className="text-textSecondary">
            ≈ 0.00 USDC
          </Typography>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Button 
          variant="primary" 
          className="h-16 flex flex-col items-center justify-center space-y-1"
          onClick={() => onNavigate('buy')}
        >
          <ArrowDownLeft className="w-5 h-5" />
          <span className="text-sm">Buy Crypto</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-16 flex flex-col items-center justify-center space-y-1"
          onClick={() => onNavigate('send')}
        >
          <ArrowUpRight className="w-5 h-5" />
          <span className="text-sm">Send</span>
        </Button>
      </div>

      {/* Feature Cards */}
      <div className="space-y-4">
        <Card 
          className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onNavigate('history')}
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <History className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <Typography variant="headline" className="text-sm mb-1">
                Transaction History
              </Typography>
              <Typography variant="caption">
                View all your payments and transfers
              </Typography>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-accent" />
            </div>
            <div className="flex-1">
              <Typography variant="headline" className="text-sm mb-1">
                Earn Rewards
              </Typography>
              <Typography variant="caption">
                Get cashback on transactions (Coming Soon)
              </Typography>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;