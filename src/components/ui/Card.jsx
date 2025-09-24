import React from 'react';

const Card = ({ children, variant = 'default', className = '', onClick, ...props }) => {
  const baseClasses = 'bg-surface rounded-xl';
  
  const variants = {
    default: 'shadow-card',
    elevated: 'shadow-modal'
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  return (
    <div className={classes} onClick={onClick} {...props}>
      {children}
    </div>
  );
};

export default Card;