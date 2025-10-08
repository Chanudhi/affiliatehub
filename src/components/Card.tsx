import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
}

const Card = ({ children, className = '', hoverable = false }: CardProps) => {
  const baseClasses = 'bg-background-light dark:bg-background-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden';
  const hoverClasses = hoverable ? 'hover:shadow-md transition-shadow' : '';
  
  const classes = `${baseClasses} ${hoverClasses} ${className}`;
  
  return (
    <div className={classes}>
      {children}
    </div>
  );
};

export default Card;