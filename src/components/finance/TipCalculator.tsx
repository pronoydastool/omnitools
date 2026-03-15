import { useState } from 'react';

export default function TipCalculator() {
  const [bill, setBill] = useState<number | ''>(50);
  const [tipPercent, setTipPercent] = useState(15);
  const [people, setPeople] = useState(1);

  const tipAmount = (Number(bill) * tipPercent) / 100;
  const total = Number(bill) + tipAmount;
  const perPerson = total / people;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Bill Amount ($)</label>
          <input 
            type="number" 
            value={bill} 
            onChange={e => setBill(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-4">Tip Percentage: {tipPercent}%</label>
          <div className="flex gap-2">
            {[10, 15, 18, 20, 25].map(p => (
              <button
                key={p}
                onClick={() => setTipPercent(p)}
                className={`flex-1 py-2 rounded-xl text-sm font-bold transition-colors ${tipPercent === p ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}
              >
                {p}%
              </button>
            ))}
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={tipPercent} 
            onChange={e => setTipPercent(Number(e.target.value))}
            className="w-full mt-4 accent-indigo-600"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Split Between {people} People</label>
          <div className="flex items-center gap-4">
            <button onClick={() => setPeople(Math.max(1, people - 1))} className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-xl font-bold">-</button>
            <div className="flex-1 text-center text-2xl font-bold">{people}</div>
            <button onClick={() => setPeople(people + 1)} className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-xl font-bold">+</button>
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none space-y-6">
        <div className="flex justify-between items-center">
          <div className="text-sm opacity-80 uppercase tracking-wider">Tip Amount</div>
          <div className="text-2xl font-bold">${tipAmount.toFixed(2)}</div>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-sm opacity-80 uppercase tracking-wider">Total Bill</div>
          <div className="text-2xl font-bold">${total.toFixed(2)}</div>
        </div>
        <div className="pt-6 border-t border-white/20 flex justify-between items-center">
          <div>
            <div className="text-sm opacity-80 uppercase tracking-wider">Per Person</div>
            <div className="text-xs opacity-60">Including tip</div>
          </div>
          <div className="text-4xl font-bold">${perPerson.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}
