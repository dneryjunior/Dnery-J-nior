import React, { useState } from 'react';
import CalculatorButton from './CalculatorButton';
import { useTheme } from '../contexts/ThemeContext';

const StandardCalculator: React.FC = () => {
    const { theme } = useTheme();
    const [displayValue, setDisplayValue] = useState<string>('0');
    const [firstOperand, setFirstOperand] = useState<number | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForSecondOperand, setWaitingForSecondOperand] = useState<boolean>(false);
  
    const MAX_DISPLAY_LENGTH = 12;
  
    const formatDisplayValue = (value: string): string => {
      if (value.length > MAX_DISPLAY_LENGTH) {
        return parseFloat(value).toExponential(5);
      }
      return value;
    };
    
    const inputDigit = (digit: string) => {
      if (displayValue.length >= MAX_DISPLAY_LENGTH && !waitingForSecondOperand) return;
      
      if (waitingForSecondOperand) {
        setDisplayValue(digit);
        setWaitingForSecondOperand(false);
      } else {
        setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
      }
    };
  
    const inputDecimal = () => {
      if (waitingForSecondOperand) {
        setDisplayValue('0.');
        setWaitingForSecondOperand(false);
        return;
      }
      if (!displayValue.includes('.')) {
        setDisplayValue(displayValue + '.');
      }
    };
  
    const clearCalculator = () => {
      setDisplayValue('0');
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecondOperand(false);
    };

    const handleSquareRoot = () => {
      const inputValue = parseFloat(displayValue);
      if (inputValue < 0) {
        setDisplayValue('Error');
        setFirstOperand(null);
        setOperator(null);
        setWaitingForSecondOperand(true);
        return;
      }
      const result = Math.sqrt(inputValue);
      const resultString = String(result);
      setDisplayValue(formatDisplayValue(resultString));
      setWaitingForSecondOperand(true);
    };
    
    const performCalculation = (): number | null => {
        const inputValue = parseFloat(displayValue);
        if (firstOperand === null || operator === null) {
            return inputValue;
        }
        
        let result = 0;
        switch (operator) {
          case '+':
            result = firstOperand + inputValue;
            break;
          case '-':
            result = firstOperand - inputValue;
            break;
          case '*':
            result = firstOperand * inputValue;
            break;
          case '/':
            if (inputValue === 0) {
                return null; // Division by zero
            }
            result = firstOperand / inputValue;
            break;
          default:
            return inputValue;
        }
        return result;
    }
  
    const handleOperator = (nextOperator: string) => {
      const inputValue = parseFloat(displayValue);
  
      if (operator && waitingForSecondOperand) {
        setOperator(nextOperator);
        return;
      }
  
      if (firstOperand === null) {
        setFirstOperand(inputValue);
      } else if (operator) {
        const result = performCalculation();
        if (result === null) {
            setDisplayValue('Error');
            setFirstOperand(null);
            setOperator(null);
            setWaitingForSecondOperand(true);
            return;
        }
        const resultString = String(result);
        setDisplayValue(formatDisplayValue(resultString));
        setFirstOperand(result);
      }
  
      setWaitingForSecondOperand(true);
      setOperator(nextOperator);
    };
  
    const handleEquals = () => {
        if (operator === null || firstOperand === null) {
            return;
        }
        
        const result = performCalculation();
        if (result === null) {
            setDisplayValue('Error');
        } else {
            const resultString = String(result);
            setDisplayValue(formatDisplayValue(resultString));
        }
        
        setFirstOperand(null);
        setOperator(null);
        setWaitingForSecondOperand(true); // Ready for a new calculation
    }
    
    const isDark = theme === 'dark';
    const functionButtonClasses = isDark ? 'bg-gray-600 hover:bg-gray-500 active:bg-gray-700' : 'bg-gray-300 hover:bg-gray-400 active:bg-gray-500';
  
    return (
        <>
          <div className={`text-5xl text-right font-mono px-6 pb-6 break-all ${isDark ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-900'}`}>
            {formatDisplayValue(displayValue)}
          </div>
  
          <div className="grid grid-cols-4 gap-2 p-4">
            <CalculatorButton onClick={clearCalculator} className={functionButtonClasses}>C</CalculatorButton>
            <CalculatorButton onClick={handleSquareRoot} className={functionButtonClasses}>√</CalculatorButton>
            <CalculatorButton onClick={() => setDisplayValue(String(parseFloat(displayValue) * -1))} className={functionButtonClasses}>±</CalculatorButton>
            <CalculatorButton onClick={() => handleOperator('/')} className="bg-orange-500 hover:bg-orange-400 active:bg-orange-600">÷</CalculatorButton>
  
            <CalculatorButton onClick={() => inputDigit('7')}>7</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit('8')}>8</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit('9')}>9</CalculatorButton>
            <CalculatorButton onClick={() => handleOperator('*')} className="bg-orange-500 hover:bg-orange-400 active:bg-orange-600">×</CalculatorButton>
  
            <CalculatorButton onClick={() => inputDigit('4')}>4</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit('5')}>5</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit('6')}>6</CalculatorButton>
            <CalculatorButton onClick={() => handleOperator('-')} className="bg-orange-500 hover:bg-orange-400 active:bg-orange-600">−</CalculatorButton>
            
            <CalculatorButton onClick={() => inputDigit('1')}>1</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit('2')}>2</CalculatorButton>
            <CalculatorButton onClick={() => inputDigit('3')}>3</CalculatorButton>
            <CalculatorButton onClick={() => handleOperator('+')} className="bg-orange-500 hover:bg-orange-400 active:bg-orange-600">+</CalculatorButton>
  
            <CalculatorButton onClick={() => inputDigit('0')} className="col-span-2">0</CalculatorButton>
            <CalculatorButton onClick={inputDecimal}>.</CalculatorButton>
            <CalculatorButton onClick={handleEquals} className="bg-orange-500 hover:bg-orange-400 active:bg-orange-600">=</CalculatorButton>
          </div>
        </>
      );
}

export default StandardCalculator;