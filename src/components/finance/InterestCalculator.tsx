import { useState } from 'react';

export default function InterestCalculator() {
  const [mode, setMode] = useState<'simple' | 'compound'>('compound');
  const [principal, setPrincipal] = useState<number | ''>(10000);
  const [rate, setRate] = useState<number | ''>(5);
  const [time, setTime] = useState<number | ''>(5);
  const [frequency, setFrequency] = useState(12); // Monthly for compound

  const calculateInterest = () => {
    const p = Number(principal);
    const r = Number(rate) / 100;
    const t = Number(time);
    const n = frequency;

    if (mode === 'simple') {
      const interest = p * r * t;
      return { total: p + interest, interest };
    } else {
      const total = p * Math.pow(1 + r / n, n * t);
      return { total, interest: total - p };
    }
  };

  const { total, interest } = calculateInterest();

  return (
    <div className="space-y-6">
      <div className="flex justify-center gap-2">
        {['simple', 'compound'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m as 'simple' | 'compound')}
            className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-colors ${
              mode === m ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
            }`}
          >
            {m} Interest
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

        {mode === 'compound' && (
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
              <option value={365}>Daily</option>
            </select>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
          <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Total Amount</div>
          <div className="text-5xl font-black mb-1">${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          <div className="text-sm opacity-90">Interest Earned: ${interest.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        </div>
      </div>
    </div>
  );
}
