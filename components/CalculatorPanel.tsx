import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

// Icons
const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);
  
const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

type CalculatorMode = 'standard' | 'date' | 'currency';

interface CalculatorPanelProps {
  children: React.ReactNode;
  mode: CalculatorMode;
  onSetMode: (mode: CalculatorMode) => void;
}

const CalculatorPanel: React.FC<CalculatorPanelProps> = ({ children, mode, onSetMode }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  const panelClasses = `w-full max-w-xs md:max-w-sm mx-auto ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-2xl shadow-2xl overflow-hidden border-4 transition-colors duration-300`;

  const themeButtonClasses = `p-2 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500 ${isDark ? 'text-gray-400 hover:bg-gray-700 focus:ring-offset-gray-800' : 'text-gray-500 hover:bg-gray-200 focus:ring-offset-white'}`;
  
  const ModeButton: React.FC<{
    targetMode: CalculatorMode;
    label: string;
    children: React.ReactNode;
  }> = ({ targetMode, label, children }) => {
    const isActive = mode === targetMode;
    const baseClasses = "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-500";
    const themeClasses = isDark ? 'focus:ring-offset-gray-900' : 'focus:ring-offset-gray-100';
    const activeClasses = isDark ? 'bg-purple-600 text-white' : 'bg-purple-500 text-white';
    const inactiveClasses = isDark ? 'text-gray-400 hover:bg-gray-700 hover:text-white' : 'text-gray-500 hover:bg-gray-200';
    
    return (
      <button 
        onClick={() => onSetMode(targetMode)}
        className={`${baseClasses} ${themeClasses} ${isActive ? activeClasses : inactiveClasses}`}
        aria-label={label}
        aria-pressed={isActive}
      >
        {children}
      </button>
    );
  };
  
  return (
    <div className={panelClasses}>
      <div className="flex justify-between items-center p-2">
        <div className={`flex items-center p-1 rounded-xl space-x-1 ${isDark ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <ModeButton targetMode="standard" label="Calculadora Padrão">Padrão</ModeButton>
            <ModeButton targetMode="date" label="Calculadora de Datas">Data</ModeButton>
            <ModeButton targetMode="currency" label="Conversor de Moeda">Moeda</ModeButton>
        </div>
        <button
          onClick={toggleTheme}
          className={themeButtonClasses}
          aria-label={isDark ? "Mudar para tema claro" : "Mudar para tema escuro"}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
      {children}
    </div>
  );
};

export default CalculatorPanel;