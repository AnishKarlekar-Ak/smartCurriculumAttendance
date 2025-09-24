import React from 'react';

const Card = ({ children, className, ...props }) => {
  const baseClasses =
    'rounded-lg bg-white p-6 shadow-md transition-all duration-300 ease-in-out hover:shadow-lg ';
  
  return (
    <div
      className={`${baseClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;