import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface CalculatorButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ onClick, children, className = '' }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const baseClasses = 
    "text-3xl font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-150 ease-in-out transform active:scale-95 flex items-center justify-center h-20";
  
  const themeClasses = isDark 
    ? 'text-white focus:ring-offset-2 focus:ring-offset-gray-800'
    : 'text-gray-900 focus:ring-offset-2 focus:ring-offset-white';

  const defaultBg = isDark
    ? "bg-gray-700 hover:bg-gray-600 active:bg-gray-800"
    : "bg-gray-200 hover:bg-gray-300 active:bg-gray-400";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${themeClasses} ${className || defaultBg}`}
    >
      {children}
    </button>
  );
};

export default CalculatorButton;
