import { useState } from 'react';

export default function BreakEvenCalculator() {
  const [fixedCosts, setFixedCosts] = useState<number | ''>(5000);
  const [variableCost, setVariableCost] = useState<number | ''>(20);
  const [sellingPrice, setSellingPrice] = useState<number | ''>(50);

  const calculate = () => {
    const fc = Number(fixedCosts);
    const vc = Number(variableCost);
    const sp = Number(sellingPrice);

    const contributionMargin = sp - vc;
    const breakEvenUnits = contributionMargin > 0 ? fc / contributionMargin : 0;
    const breakEvenRevenue = breakEvenUnits * sp;

    return { breakEvenUnits, breakEvenRevenue, contributionMargin };
  };

  const { breakEvenUnits, breakEvenRevenue, contributionMargin } = calculate();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Total Fixed Costs ($)</label>
          <input
            type="number"
            value={fixedCosts}
            onChange={e => setFixedCosts(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Variable Cost / Unit ($)</label>
            <input
              type="number"
              value={variableCost}
              onChange={e => setVariableCost(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Selling Price / Unit ($)</label>
            <input
              type="number"
              value={sellingPrice}
              onChange={e => setSellingPrice(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none">
          <div className="text-center mb-6">
            <div className="text-xs opacity-80 uppercase tracking-widest mb-1">Break-Even Units</div>
            <div className="text-5xl font-black">{Math.ceil(breakEvenUnits).toLocaleString()}</div>
            <div className="text-sm opacity-70 mt-1">Units needed to cover costs</div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
            <div className="text-center">
              <div className="text-[10px] opacity-60 uppercase tracking-widest mb-1">Break-Even Revenue</div>
              <div className="text-2xl font-bold">${breakEvenRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </div>
            <div className="text-center">
              <div className="text-[10px] opacity-60 uppercase tracking-widest mb-1">Unit Contribution</div>
              <div className="text-2xl font-bold">${contributionMargin.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
