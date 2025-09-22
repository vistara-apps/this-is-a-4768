import React from 'react';

const Card = ({ 
  children, 
  variant = 'default', 
  className = '',
  ...props 
}) => {
  const variants = {
    default: 'bg-surface border border-gray-200 shadow-card',
    elevated: 'bg-surface border border-gray-200 shadow-hover'
  };

  const classes = `
    rounded-lg p-4 sm:p-6 transition-shadow duration-150
    ${variants[variant]}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;