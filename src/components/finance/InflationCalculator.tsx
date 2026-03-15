import { useState } from 'react';

export default function InflationCalculator() {
  const [amount, setAmount] = useState<number | ''>(1000);
  const [rate, setRate] = useState<number | ''>(3);
  const [years, setYears] = useState<number | ''>(10);

  const calculate = () => {
    const a = Number(amount);
    const r = Number(rate) / 100;
    const y = Number(years);

    const futureValue = a * Math.pow(1 + r, y);
    const purchasingPower = a / Math.pow(1 + r, y);

    return { futureValue, purchasingPower };
  };

  const { futureValue, purchasingPower } = calculate();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Initial Amount ($)</label>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Inflation Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={e => setRate(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Years</label>
            <input
              type="number"
              value={years}
              onChange={e => setYears(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none space-y-8">
          <div className="text-center">
            <div className="text-xs opacity-80 uppercase tracking-widest mb-1">Future Cost of ${amount}</div>
            <div className="text-5xl font-black">${futureValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <div className="text-sm opacity-70 mt-1">What ${amount} will cost in {years} years</div>
          </div>
          
          <div className="text-center pt-8 border-t border-white/10">
            <div className="text-xs opacity-80 uppercase tracking-widest mb-1">Future Purchasing Power</div>
            <div className="text-4xl font-bold">${purchasingPower.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <div className="text-sm opacity-70 mt-1">What ${amount} will be worth in {years} years</div>
          </div>
        </div>
      </div>
    </div>
  );
}
