import React, { useState, useEffect, useCallback } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const RefreshIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M4 4l1.5 1.5A9 9 0 0120.5 11M20 20l-1.5-1.5A9 9 0 003.5 13" />
    </svg>
);

const CurrencyConverter: React.FC = () => {
  const { theme } = useTheme();
  const [usd, setUsd] = useState<string>('');
  const [brl, setBrl] = useState<string>('');
  const [rate, setRate] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const isDark = theme === 'dark';

  const fetchRate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/USD');
      if (!response.ok) {
        throw new Error('A resposta da rede não foi boa');
      }
      const data = await response.json();
      if (data.result === 'success' && data.rates.BRL) {
        setRate(data.rates.BRL);
      } else {
        throw new Error('Formato de dados da API inválido.');
      }
    } catch (e) {
      setError('Falha ao buscar a taxa de câmbio.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRate();
  }, [fetchRate]);

  const handleUsdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*\.?\d{0,2}$/.test(value)) {
      setUsd(value);
      const usdValue = parseFloat(value);
      if (!isNaN(usdValue) && rate) {
        setBrl((usdValue * rate).toFixed(2));
      } else {
        setBrl('');
      }
    }
  };

  const inputClasses = `w-full p-3 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors duration-300 ${
    isDark
      ? 'bg-gray-700 text-white border border-gray-600 focus:ring-offset-gray-800'
      : 'bg-gray-200 text-gray-900 border border-gray-300 focus:ring-offset-white'
  }`;
  
  const labelClasses = `block mb-2 text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`;

  const buttonClasses = `p-2 rounded-full transition-colors duration-200 ${isDark ? 'text-gray-400 hover:bg-gray-700 focus:ring-offset-gray-800' : 'text-gray-500 hover:bg-gray-200 focus:ring-offset-white'} focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed`;

  return (
    <div className="px-6 pb-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Conversor de Moeda</h3>
        <button onClick={fetchRate} disabled={isLoading} className={buttonClasses} aria-label="Atualizar taxa de câmbio">
            <RefreshIcon />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="usd-input" className={labelClasses}>Dólar (USD)</label>
          <div className="relative">
            <span className={`absolute inset-y-0 left-0 flex items-center pl-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>$</span>
            <input 
              type="text"
              inputMode="decimal"
              id="usd-input" 
              value={usd} 
              onChange={handleUsdChange} 
              className={`${inputClasses} pl-7`}
              placeholder="0.00"
              aria-label="Valor em Dólar Americano"
              disabled={isLoading || error !== null}
            />
          </div>
        </div>
        <div>
          <label htmlFor="brl-output" className={labelClasses}>Real (BRL)</label>
           <div className="relative">
             <span className={`absolute inset-y-0 left-0 flex items-center pl-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>R$</span>
             <input
              type="text"
              id="brl-output"
              value={brl}
              readOnly
              className={`${inputClasses} pl-8 ${isDark ? 'bg-gray-900' : 'bg-gray-300'} cursor-not-allowed`}
              placeholder="0,00"
              aria-label="Valor em Real Brasileiro"
            />
           </div>
        </div>
      </div>
      
      <div className={`text-center mt-6 text-xs h-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
        {isLoading && <span>Buscando taxa de câmbio...</span>}
        {error && <span className="text-red-500">{error}</span>}
        {rate && !isLoading && !error && (
            <span>Taxa: 1 USD = {rate.toFixed(4).replace('.', ',')} BRL</span>
        )}
      </div>

    </div>
  );
};

export default CurrencyConverter;