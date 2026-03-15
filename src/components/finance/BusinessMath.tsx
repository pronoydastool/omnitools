import { useState } from 'react';

export default function BusinessMath() {
  const [mode, setMode] = useState<'annuity' | 'perpetuity'>('annuity');
  const [payment, setPayment] = useState<number | ''>(1000);
  const [rate, setRate] = useState<number | ''>(5);
  const [time, setTime] = useState<number | ''>(20);
  const [type, setType] = useState<'pv' | 'fv'>('pv');

  const calculate = () => {
    const p = Number(payment);
    const r = Number(rate) / 100;
    const t = Number(time);

    if (mode === 'perpetuity') {
      return { label: 'Present Value of Perpetuity', value: p / r };
    } else {
      if (type === 'pv') {
        const pv = p * ((1 - Math.pow(1 + r, -t)) / r);
        return { label: 'Present Value of Annuity', value: pv };
      } else {
        const fv = p * ((Math.pow(1 + r, t) - 1) / r);
        return { label: 'Future Value of Annuity', value: fv };
      }
    }
  };

  const { label, value } = calculate();

  return (
    <div className="space-y-6">
      <div className="flex justify-center gap-2">
        {['annuity', 'perpetuity'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m as any)}
            className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-colors ${
              mode === m ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        {mode === 'annuity' && (
          <div className="flex justify-center gap-2 mb-4">
            {['pv', 'fv'].map(t => (
              <button
                key={t}
                onClick={() => setType(t as any)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase transition-colors ${
                  type === t ? 'bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-50' : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-400'
                }`}
              >
                {t === 'pv' ? 'Present Value' : 'Future Value'}
              </button>
            ))}
          </div>
        )}

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Periodic Payment ($)</label>
          <input
            type="number"
            value={payment}
            onChange={e => setPayment(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Discount Rate (%)</label>
          <input
            type="number"
            value={rate}
            onChange={e => setRate(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        {mode === 'annuity' && (
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Number of Periods (Years)</label>
            <input
              type="number"
              value={time}
              onChange={e => setTime(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        )}
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">{label}</div>
        <div className="text-5xl font-black mb-1">${value.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
      </div>
    </div>
  );
}
