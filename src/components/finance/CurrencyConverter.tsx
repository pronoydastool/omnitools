import { useState } from 'react';

const rates = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 150.5,
  CAD: 1.35,
  AUD: 1.52,
  INR: 82.9,
  CNY: 7.19,
};

export default function CurrencyConverter() {
  const [amount, setAmount] = useState<number | ''>(100);
  const [from, setFrom] = useState<keyof typeof rates>('USD');
  const [to, setTo] = useState<keyof typeof rates>('EUR');

  const convert = () => {
    const a = Number(amount);
    const result = (a / rates[from]) * rates[to];
    return result;
  };

  const result = convert();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Amount</label>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">From</label>
            <select
              value={from}
              onChange={e => setFrom(e.target.value as any)}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
            >
              {Object.keys(rates).map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="flex justify-center">
            <button 
              onClick={() => { const temp = from; setFrom(to); setTo(temp); }}
              className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-indigo-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>
            </button>
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">To</label>
            <select
              value={to}
              onChange={e => setTo(e.target.value as any)}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
            >
              {Object.keys(rates).map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Converted Amount</div>
        <div className="text-5xl font-black mb-1">{result.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        <div className="text-lg opacity-90">{to}</div>
        <div className="mt-4 text-[10px] opacity-40 italic">
          * Exchange rates are static mocks for demonstration.
        </div>
      </div>
    </div>
  );
}
