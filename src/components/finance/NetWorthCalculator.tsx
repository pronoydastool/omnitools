import { useState } from 'react';

export default function NetWorthCalculator() {
  const [assets, setAssets] = useState({
    cash: 5000,
    investments: 25000,
    realEstate: 350000,
    vehicles: 20000,
    other: 5000
  });

  const [liabilities, setLiabilities] = useState({
    mortgage: 280000,
    carLoan: 15000,
    studentLoan: 20000,
    creditCard: 5000,
    other: 0
  });

  const totalAssets = (Object.values(assets) as number[]).reduce((a, b) => a + b, 0);
  const totalLiabilities = (Object.values(liabilities) as number[]).reduce((a, b) => a + b, 0);
  const netWorth = totalAssets - totalLiabilities;

  const updateAsset = (key: keyof typeof assets, val: number) => {
    setAssets(prev => ({ ...prev, [key]: val }));
  };

  const updateLiability = (key: keyof typeof liabilities, val: number) => {
    setLiabilities(prev => ({ ...prev, [key]: val }));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-600">Assets</h3>
          {Object.entries(assets).map(([key, val]) => (
            <div key={key}>
              <label className="block text-xs text-zinc-500 capitalize mb-1">{key.replace(/([A-Z])/g, ' $1')}</label>
              <input
                type="number"
                value={val}
                onChange={e => updateAsset(key as any, Number(e.target.value))}
                className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          ))}
          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
            <span className="text-xs font-bold uppercase opacity-60">Total Assets</span>
            <span className="text-lg font-black text-emerald-600">${totalAssets.toLocaleString()}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-rose-600">Liabilities</h3>
          {Object.entries(liabilities).map(([key, val]) => (
            <div key={key}>
              <label className="block text-xs text-zinc-500 capitalize mb-1">{key.replace(/([A-Z])/g, ' $1')}</label>
              <input
                type="number"
                value={val}
                onChange={e => updateLiability(key as any, Number(e.target.value))}
                className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl text-sm font-bold focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>
          ))}
          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
            <span className="text-xs font-bold uppercase opacity-60">Total Liabilities</span>
            <span className="text-lg font-black text-rose-600">${totalLiabilities.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Your Net Worth</div>
        <div className="text-6xl font-black mb-1">${netWorth.toLocaleString()}</div>
        <div className="text-sm opacity-60 italic">Assets minus Liabilities</div>
      </div>
    </div>
  );
}
