import React, { useState } from 'react';
import { useTheme } from './contexts/ThemeContext';
import StandardCalculator from './components/StandardCalculator';
import DateCalculator from './components/DateCalculator';
import CurrencyConverter from './components/CurrencyConverter';
import CalculatorPanel from './components/CalculatorPanel';

type CalculatorMode = 'standard' | 'date' | 'currency';

const App: React.FC = () => {
    const { theme } = useTheme();
    const [mode, setMode] = useState<CalculatorMode>('standard');
    const isDark = theme === 'dark';

    return (
        <main className={`${isDark ? 'bg-gray-900' : 'bg-gray-100'} min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans transition-colors duration-300`}>
    
          <div className="text-center mb-8">
            <h1 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} tracking-wider`}>
              Seja bem-vindo ao meu mundo!
            </h1>
            <h2 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mt-2">
              Dnery Júnior
            </h2>
          </div>
          
          <CalculatorPanel
            mode={mode}
            onSetMode={setMode}
          >
            {mode === 'standard' && <StandardCalculator />}
            {mode === 'date' && <DateCalculator />}
            {mode === 'currency' && <CurrencyConverter />}
          </CalculatorPanel>

        </main>
      );
};

export default App;