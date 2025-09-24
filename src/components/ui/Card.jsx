import React from 'react';

const Card = ({ 
  children, 
  className = '',
  variant = 'default',
  onClick,
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-xl border border-gray-200 transition-all duration-200';
  
  const variants = {
    default: 'shadow-card',
    elevated: 'shadow-modal',
  };

  const interactiveClasses = onClick 
    ? 'cursor-pointer hover:shadow-lg hover:-translate-y-0.5' 
    : '';

  const classes = `${baseClasses} ${variants[variant]} ${interactiveClasses} ${className}`;

  return (
    <div 
      className={classes}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;