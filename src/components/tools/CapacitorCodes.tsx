import { useState } from 'react';

export default function CapacitorCodes() {
  const [code, setCode] = useState('104');

  const calculateCapacitance = (val: string) => {
    if (val.length < 2) return 'Invalid';
    const digits = val.slice(0, 2);
    const multiplier = val.length === 3 ? parseInt(val[2]) : 0;
    
    if (isNaN(parseInt(digits)) || isNaN(multiplier)) return 'Invalid';

    const pf = parseInt(digits) * Math.pow(10, multiplier);
    
    if (pf >= 1000000) return (pf / 1000000).toFixed(2) + ' µF';
    if (pf >= 1000) return (pf / 1000).toFixed(2) + ' nF';
    return pf + ' pF';
  };

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col items-center">
        <div className="w-32 h-32 bg-orange-100 dark:bg-orange-900/30 rounded-2xl border-4 border-orange-200 dark:border-orange-800 flex items-center justify-center mb-8 relative">
          <div className="absolute -bottom-8 left-1/4 w-1 h-12 bg-zinc-300 dark:bg-zinc-700" />
          <div className="absolute -bottom-8 right-1/4 w-1 h-12 bg-zinc-300 dark:bg-zinc-700" />
          <span className="text-2xl font-mono font-bold text-orange-800 dark:text-orange-200">{code}</span>
        </div>

        <div className="text-center">
          <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Capacitance</div>
          <div className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">{calculateCapacitance(code)}</div>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Enter 3-Digit Code</label>
        <input 
          type="text" 
          maxLength={3}
          value={code}
          onChange={e => setCode(e.target.value.replace(/\D/g, ''))}
          className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-center text-3xl font-mono focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="104"
        />
        <p className="mt-4 text-xs text-zinc-400 text-center">
          Example: 104 = 10 + 0000 pF = 100,000 pF = 100 nF = 0.1 µF
        </p>
      </div>
    </div>
  );
}
