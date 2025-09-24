import React, { useState, useEffect } from 'react';

const Toast = ({ message, type, duration = 3000 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [message, duration]);

  if (!isVisible) return null;

  const baseClasses =
    'fixed bottom-4 left-1/2 -translate-x-1/2 p-4 rounded-md text-white shadow-lg transition-all transform ease-in-out ' +
    'z-50';

  const typeClasses = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  };

  return (
    <div className={`${baseClasses} ${typeClasses[type]}`}>
      <div className="flex items-center">
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;