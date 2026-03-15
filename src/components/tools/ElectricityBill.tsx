import { useState } from 'react';

export default function ElectricityBill() {
  const [prevReading, setPrevReading] = useState<number | ''>(12450);
  const [currReading, setCurrReading] = useState<number | ''>(12680);
  const [rate, setRate] = useState<number | ''>(0.15);

  const consumption = Number(currReading) - Number(prevReading);
  const total = consumption * Number(rate);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Previous (kWh)</label>
            <input 
              type="number" 
              value={prevReading} 
              onChange={e => setPrevReading(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Current (kWh)</label>
            <input 
              type="number" 
              value={currReading} 
              onChange={e => setCurrReading(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Rate per kWh ($)</label>
          <input 
            type="number" 
            step="0.01"
            value={rate} 
            onChange={e => setRate(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Usage</div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{consumption} kWh</div>
        </div>
        <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg shadow-indigo-200 dark:shadow-none">
          <div className="text-xs opacity-80 uppercase tracking-wider mb-1">Estimated Bill</div>
          <div className="text-2xl font-bold">${total.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}
