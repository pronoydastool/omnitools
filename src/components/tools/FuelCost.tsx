import { useState } from 'react';

export default function FuelCost() {
  const [distance, setDistance] = useState<number | ''>(100);
  const [consumption, setConsumption] = useState<number | ''>(8);
  const [price, setPrice] = useState<number | ''>(1.5);

  const totalFuel = (Number(distance) / 100) * Number(consumption);
  const totalCost = totalFuel * Number(price);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Distance (km)</label>
            <input type="number" value={distance} onChange={e => setDistance(Number(e.target.value))} className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Fuel Consumption (L/100km)</label>
            <input type="number" value={consumption} onChange={e => setConsumption(Number(e.target.value))} className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Fuel Price (per Liter)</label>
            <input type="number" value={price} onChange={e => setPrice(Number(e.target.value))} className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg shadow-indigo-200 dark:shadow-none">
          <div className="text-xs opacity-80 uppercase tracking-wider mb-1">Total Cost</div>
          <div className="text-3xl font-bold">${totalCost.toFixed(2)}</div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Fuel Needed</div>
          <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">{totalFuel.toFixed(1)} L</div>
        </div>
      </div>
    </div>
  );
}
