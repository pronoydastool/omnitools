import { useState } from 'react';

export default function SavingsCalculator() {
  const [mode, setMode] = useState<'fd' | 'cd'>('fd');
  const [principal, setPrincipal] = useState<number | ''>(10000);
  const [rate, setRate] = useState<number | ''>(6.5);
  const [time, setTime] = useState<number | ''>(5);
  const [frequency, setFrequency] = useState(4); // Quarterly for FD/CD

  const calculate = () => {
    const p = Number(principal);
    const r = Number(rate) / 100;
    const t = Number(time);
    const n = frequency;

    const total = p * Math.pow(1 + r / n, n * t);
    const interest = total - p;
    return { total, interest };
  };

  const { total, interest } = calculate();

  return (
    <div className="space-y-6">
      <div className="flex justify-center gap-2">
        {['fd', 'cd'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m as any)}
            className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-colors ${
              mode === m ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
            }`}
          >
            {m === 'fd' ? 'Fixed Deposit' : 'Certificate of Deposit'}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Principal Amount ($)</label>
          <input
            type="number"
            value={principal}
            onChange={e => setPrincipal(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={e => setRate(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Time (Years)</label>
            <input
              type="number"
              value={time}
              onChange={e => setTime(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Compounding Frequency</label>
          <select
            value={frequency}
            onChange={e => setFrequency(Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
          >
            <option value={1}>Annually</option>
            <option value={2}>Semi-Annually</option>
            <option value={4}>Quarterly</option>
            <option value={12}>Monthly</option>
          </select>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Maturity Value</div>
        <div className="text-5xl font-black mb-1">${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        <div className="text-sm opacity-90">Interest Earned: ${interest.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
      </div>
    </div>
  );
}
