import { useState } from 'react';

export default function InvestmentCalculator() {
  const [mode, setMode] = useState<'roi' | 'stock' | 'cagr' | 'pv' | 'fv'>('roi');
  const [initial, setInitial] = useState<number | ''>(1000);
  const [final, setFinal] = useState<number | ''>(1500);
  const [time, setTime] = useState<number | ''>(5);
  const [rate, setRate] = useState<number | ''>(8);

  const calculate = () => {
    const i = Number(initial);
    const f = Number(final);
    const t = Number(time);
    const r = Number(rate) / 100;

    switch (mode) {
      case 'roi':
        return { label: 'ROI', value: ((f - i) / i) * 100, unit: '%' };
      case 'stock':
        return { label: 'Total Return', value: ((f - i) / i) * 100, unit: '%' };
      case 'cagr':
        return { label: 'CAGR', value: (Math.pow(f / i, 1 / t) - 1) * 100, unit: '%' };
      case 'pv':
        return { label: 'Present Value', value: f / Math.pow(1 + r, t), unit: '$' };
      case 'fv':
        return { label: 'Future Value', value: i * Math.pow(1 + r, t), unit: '$' };
      default:
        return { label: '', value: 0, unit: '' };
    }
  };

  const { label, value, unit } = calculate();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-center gap-2">
        {['roi', 'stock', 'cagr', 'pv', 'fv'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-colors ${
              mode === m ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        {(mode === 'roi' || mode === 'stock' || mode === 'cagr' || mode === 'fv') && (
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Initial Investment ($)</label>
            <input
              type="number"
              value={initial}
              onChange={e => setInitial(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        )}

        {(mode === 'roi' || mode === 'stock' || mode === 'cagr' || mode === 'pv') && (
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Final Value ($)</label>
            <input
              type="number"
              value={final}
              onChange={e => setFinal(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        )}

        {(mode === 'cagr' || mode === 'pv' || mode === 'fv') && (
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Time (Years)</label>
            <input
              type="number"
              value={time}
              onChange={e => setTime(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        )}

        {(mode === 'pv' || mode === 'fv') && (
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={e => setRate(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        )}
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">{label}</div>
        <div className="text-5xl font-black mb-1">
          {unit === '$' ? '$' : ''}
          {value.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          {unit === '%' ? '%' : ''}
        </div>
      </div>
    </div>
  );
}
