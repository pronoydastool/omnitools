import { useState } from 'react';

export default function DailyFinance() {
  const [mode, setMode] = useState<'percentage' | 'tax'>('percentage');
  const [value1, setValue1] = useState<number | ''>(100);
  const [value2, setValue2] = useState<number | ''>(15);

  const calculate = () => {
    const v1 = Number(value1);
    const v2 = Number(value2);

    if (mode === 'percentage') {
      // What is V2% of V1?
      const result = (v2 / 100) * v1;
      return { label: `${v2}% of ${v1}`, value: result };
    } else {
      // Service Tax (V2% on V1)
      const tax = (v2 / 100) * v1;
      const total = v1 + tax;
      return { label: `Total with ${v2}% Tax`, value: total, sub: `Tax: $${tax.toFixed(2)}` };
    }
  };

  const { label, value, sub } = calculate();

  return (
    <div className="space-y-6">
      <div className="flex justify-center gap-2">
        {['percentage', 'tax'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m as any)}
            className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-colors ${
              mode === m ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
            }`}
          >
            {m === 'percentage' ? 'Percentage' : 'Service Tax'}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">
            {mode === 'percentage' ? 'Total Value ($)' : 'Base Amount ($)'}
          </label>
          <input
            type="number"
            value={value1}
            onChange={e => setValue1(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">
            {mode === 'percentage' ? 'Percentage (%)' : 'Tax Rate (%)'}
          </label>
          <input
            type="number"
            value={value2}
            onChange={e => setValue2(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">{label}</div>
        <div className="text-5xl font-black mb-1">${value.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        {sub && <div className="text-sm opacity-90">{sub}</div>}
      </div>
    </div>
  );
}
