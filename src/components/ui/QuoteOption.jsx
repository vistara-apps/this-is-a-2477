import React from 'react';
import Card from './Card';
import Typography from './Typography';

const QuoteOption = ({ quote, selected = false, onSelect }) => {
  return (
    <Card 
      className={`p-4 cursor-pointer transition-all ${
        selected 
          ? 'border-2 border-primary bg-primary/5' 
          : 'border border-gray-200 hover:border-gray-300'
      }`}
      onClick={onSelect}
    >
      <div className="flex justify-between items-center">
        <div className="flex-1">
          <div className="flex justify-between items-center mb-2">
            <Typography variant="headline" className="text-sm">
              {quote.provider}
            </Typography>
            <Typography variant="body" className="font-semibold">
              {quote.fee}
            </Typography>
          </div>
          <div className="flex justify-between items-center">
            <Typography variant="caption">
              {quote.route}
            </Typography>
            <Typography variant="caption">
              ETA: {quote.eta}
            </Typography>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default QuoteOption;