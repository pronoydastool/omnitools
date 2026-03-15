import { useState } from 'react';

const commonAppliances = [
  { name: 'Refrigerator', watts: 150 },
  { name: 'Air Conditioner', watts: 1500 },
  { name: 'Laptop', watts: 50 },
  { name: 'Desktop PC', watts: 200 },
  { name: 'LED TV', watts: 60 },
  { name: 'Microwave', watts: 1000 },
  { name: 'Washing Machine', watts: 500 },
  { name: 'Light Bulb (LED)', watts: 10 },
];

export default function EnergyConsumption() {
  const [watts, setWatts] = useState<number | ''>(150);
  const [hours, setHours] = useState<number | ''>(24);
  const [days, setDays] = useState<number | ''>(30);
  const [rate, setRate] = useState<number | ''>(0.15);

  const calculateEnergy = () => {
    const w = Number(watts);
    const h = Number(hours);
    const d = Number(days);
    const r = Number(rate);
    
    const kwh = (w * h * d) / 1000;
    const cost = kwh * r;
    return { kwh, cost };
  };

  const { kwh, cost } = calculateEnergy();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-4">Common Appliances</label>
          <div className="grid grid-cols-2 gap-2">
            {commonAppliances.map(app => (
              <button
                key={app.name}
                onClick={() => setWatts(app.watts)}
                className={`p-3 rounded-xl text-xs font-bold border-2 transition-all ${
                  watts === app.watts 
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' 
                    : 'border-transparent bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {app.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Watts (W)</label>
            <input
              type="number"
              value={watts}
              onChange={e => setWatts(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Hours/Day</label>
            <input
              type="number"
              value={hours}
              onChange={e => setHours(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Days</label>
            <input
              type="number"
              value={days}
              onChange={e => setDays(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Rate ($/kWh)</label>
            <input
              type="number"
              step="0.01"
              value={rate}
              onChange={e => setRate(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total Usage</div>
          <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">{kwh.toFixed(2)} <span className="text-sm font-normal text-zinc-400">kWh</span></div>
        </div>
        <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg shadow-indigo-200 dark:shadow-none">
          <div className="text-xs opacity-80 uppercase tracking-wider mb-1">Estimated Cost</div>
          <div className="text-3xl font-bold">${cost.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}
