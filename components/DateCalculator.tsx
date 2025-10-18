import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface DateResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

const DateCalculator: React.FC = () => {
  const { theme } = useTheme();
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [result, setResult] = useState<DateResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isDark = theme === 'dark';

  const handleCalculate = () => {
    setError(null);
    setResult(null);

    if (!startDate || !endDate) {
      setError('Por favor, selecione ambas as datas.');
      return;
    }

    // Adiciona tempo para evitar problemas de fuso horário com datas à meia-noite
    const d1 = new Date(startDate + 'T00:00:00');
    const d2 = new Date(endDate + 'T00:00:00');

    if (d2 < d1) {
      setError('A data final deve ser posterior à data inicial.');
      return;
    }

    const totalDays = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));

    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();

    if (days < 0) {
      months--;
      // Dias no mês anterior à data final
      const daysInPrevMonth = new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
      days += daysInPrevMonth;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setResult({ years, months, days, totalDays });
  };

  const inputClasses = `w-full p-3 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors duration-300 ${
    isDark
      ? 'bg-gray-700 text-white border border-gray-600 focus:ring-offset-gray-800'
      : 'bg-gray-200 text-gray-900 border border-gray-300 focus:ring-offset-white'
  }`;
  
  const labelClasses = `block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`;

  return (
    <div className="px-6 pb-6">
      <h3 className={`text-2xl font-bold text-center mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Calculadora de Datas</h3>
      <div className="space-y-4">
        <div>
          <label htmlFor="startDate" className={labelClasses}>Data Inicial</label>
          <input type="date" id="startDate" value={startDate} onChange={e => setStartDate(e.target.value)} className={inputClasses} />
        </div>
        <div>
          <label htmlFor="endDate" className={labelClasses}>Data Final</label>
          <input type="date" id="endDate" value={endDate} onChange={e => setEndDate(e.target.value)} className={inputClasses} />
        </div>
      </div>
      
      <button onClick={handleCalculate} className={`w-full mt-6 text-xl font-bold py-3 rounded-lg text-white bg-purple-600 hover:bg-purple-700 active:bg-purple-800 transition-all duration-150 ease-in-out transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-purple-500 ${isDark ? 'focus:ring-offset-gray-800' : 'focus:ring-offset-white'}`}>
        Calcular Diferença
      </button>

      {error && <p className="mt-4 text-center text-red-500">{error}</p>}
      
      {result && (
        <div className={`mt-6 p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <h4 className={`text-lg font-semibold text-center mb-3 ${isDark ? 'text-white' : 'text-gray-800'}`}>Resultado</h4>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-center">
            <div className={isDark ? 'text-gray-300' : 'text-gray-600'}>Anos:</div>
            <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{result.years}</div>
            <div className={isDark ? 'text-gray-300' : 'text-gray-600'}>Meses:</div>
            <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{result.months}</div>
            <div className={isDark ? 'text-gray-300' : 'text-gray-600'}>Dias:</div>
            <div className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{result.days}</div>
            <hr className={`col-span-2 my-2 ${isDark ? 'border-gray-600' : 'border-gray-300'}`} />
            <div className={`${isDark ? 'text-gray-200' : 'text-gray-700'} font-semibold`}>Total de Dias:</div>
            <div className={`font-bold text-lg ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>{result.totalDays}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateCalculator;