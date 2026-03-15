import { useState } from 'react';

export default function MarginCalculator() {
  const [cost, setCost] = useState<number | ''>(100);
  const [revenue, setRevenue] = useState<number | ''>(150);
  const [mode, setMode] = useState<'margin' | 'markup'>('margin');

  const calculate = () => {
    const c = Number(cost);
    const r = Number(revenue);

    const profit = r - c;
    const margin = (profit / r) * 100;
    const markup = (profit / c) * 100;

    return { profit, margin, markup };
  };

  const { profit, margin, markup } = calculate();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Cost Price ($)</label>
            <input
              type="number"
              value={cost}
              onChange={e => setCost(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Selling Price ($)</label>
            <input
              type="number"
              value={revenue}
              onChange={e => setRevenue(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none">
          <div className="text-center mb-6">
            <div className="text-xs opacity-80 uppercase tracking-widest mb-1">Gross Profit</div>
            <div className="text-5xl font-black">${profit.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
            <div className="text-center">
              <div className="text-[10px] opacity-60 uppercase tracking-widest mb-1">Profit Margin</div>
              <div className="text-2xl font-bold">{margin.toFixed(2)}%</div>
            </div>
            <div className="text-center">
              <div className="text-[10px] opacity-60 uppercase tracking-widest mb-1">Markup</div>
              <div className="text-2xl font-bold">{markup.toFixed(2)}%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-50 dark:bg-zinc-800/50 p-6 rounded-3xl text-xs text-zinc-500 space-y-2">
        <p>• <strong>Margin</strong> is the percentage of the selling price that is profit.</p>
        <p>• <strong>Markup</strong> is the percentage added to the cost price to get the selling price.</p>
      </div>
    </div>
  );
}
