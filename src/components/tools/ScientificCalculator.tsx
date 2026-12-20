import { useState } from 'react';

export default function ScientificCalculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handleDigit = (digit: string) => {
    setDisplay(prev => prev === '0' ? digit : prev + digit);
  };

  const handleOperator = (op: string) => {
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const fullEquation = equation + display;
      const sanitized = fullEquation.replace('×', '*').replace('÷', '/').replace(/[^0-9+\-*/.]/g, '');
      const result = new Function('return ' + sanitized)();
      setDisplay(String(result));
      setEquation('');
    } catch (e) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleFunction = (fn: string) => {
    const val = parseFloat(display);
    let result = 0;
    switch (fn) {
      case 'sin': result = Math.sin(val); break;
      case 'cos': result = Math.cos(val); break;
      case 'tan': result = Math.tan(val); break;
      case 'sqrt': result = Math.sqrt(val); break;
      case 'log': result = Math.log10(val); break;
      case 'ln': result = Math.log(val); break;
      case 'sq': result = val * val; break;
    }
    setDisplay(String(result));
  };

  return (
    <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm max-w-sm mx-auto">
      <div className="mb-4 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl text-right overflow-hidden">
        <div className="text-xs text-zinc-500 h-4 mb-1">{equation}</div>
        <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 truncate">{display}</div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {['sin', 'cos', 'tan', 'sqrt'].map(fn => (
          <button key={fn} onClick={() => handleFunction(fn)} className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-xs font-bold uppercase hover:bg-zinc-200 dark:hover:bg-zinc-700">{fn}</button>
        ))}
        {['log', 'ln', 'x²', 'C'].map(fn => (
          <button key={fn} onClick={() => fn === 'C' ? clear() : handleFunction(fn === 'x²' ? 'sq' : fn)} className={`p-3 rounded-xl text-xs font-bold uppercase ${fn === 'C' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700'}`}>{fn}</button>
        ))}
        
        {[7, 8, 9, '÷'].map(btn => (
          <button key={btn} onClick={() => typeof btn === 'number' ? handleDigit(String(btn)) : handleOperator(String(btn))} className={`p-4 rounded-xl text-lg font-bold ${typeof btn === 'number' ? 'bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'}`}>{btn}</button>
        ))}
        {[4, 5, 6, '×'].map(btn => (
          <button key={btn} onClick={() => typeof btn === 'number' ? handleDigit(String(btn)) : handleOperator(String(btn))} className={`p-4 rounded-xl text-lg font-bold ${typeof btn === 'number' ? 'bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'}`}>{btn}</button>
        ))}
        {[1, 2, 3, '-'].map(btn => (
          <button key={btn} onClick={() => typeof btn === 'number' ? handleDigit(String(btn)) : handleOperator(String(btn))} className={`p-4 rounded-xl text-lg font-bold ${typeof btn === 'number' ? 'bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'}`}>{btn}</button>
        ))}
        {[0, '.', '=', '+'].map(btn => (
          <button key={btn} onClick={() => btn === '=' ? calculate() : btn === '.' ? handleDigit('.') : typeof btn === 'number' ? handleDigit('0') : handleOperator(String(btn))} className={`p-4 rounded-xl text-lg font-bold ${btn === '=' ? 'bg-indigo-600 text-white col-span-1' : typeof btn === 'number' || btn === '.' ? 'bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800' : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'}`}>{btn}</button>
        ))}
      </div>
    </div>
  );
}
