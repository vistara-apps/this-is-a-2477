import React from 'react';

const Typography = ({ children, variant = 'body', className = '', ...props }) => {
  const variants = {
    display: 'text-5xl font-semibold',
    headline: 'text-2xl font-bold',
    body: 'text-base font-normal leading-7',
    caption: 'text-sm font-medium text-textSecondary'
  };

  const Component = variant === 'display' || variant === 'headline' ? 'h1' : 'p';
  const classes = `${variants[variant]} ${className}`;

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
};

export default Typography;