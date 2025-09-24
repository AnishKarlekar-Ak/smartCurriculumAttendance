import React from 'react';

const Button = ({ children, className, ...props }) => {
  const baseClasses =
    'rounded-md px-4 py-2 font-semibold text-white transition-all duration-200 ease-in-out ' +
    'focus:outline-none focus:ring-2 focus:ring-opacity-75 focus:ring-blue-500 ';
  
  return (
    <button
      className={`${baseClasses} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;