import { useState } from 'react';

const conversions = {
  volume: [
    { name: 'Teaspoon (tsp)', factor: 1 },
    { name: 'Tablespoon (tbsp)', factor: 3 },
    { name: 'Fluid Ounce (fl oz)', factor: 6 },
    { name: 'Cup (cup)', factor: 48 },
    { name: 'Pint (pt)', factor: 96 },
    { name: 'Quart (qt)', factor: 192 },
    { name: 'Gallon (gal)', factor: 768 },
    { name: 'Milliliter (ml)', factor: 0.202884 },
    { name: 'Liter (l)', factor: 202.884 },
  ],
  weight: [
    { name: 'Gram (g)', factor: 1 },
    { name: 'Kilogram (kg)', factor: 1000 },
    { name: 'Ounce (oz)', factor: 28.3495 },
    { name: 'Pound (lb)', factor: 453.592 },
  ]
};

export default function CookingCalculator() {
  const [type, setType] = useState<'volume' | 'weight'>('volume');
  const [value, setValue] = useState<number | ''>(1);
  const [fromUnit, setFromUnit] = useState(conversions.volume[3]);
  const [toUnit, setToUnit] = useState(conversions.volume[7]);

  const result = (Number(value) * fromUnit.factor) / toUnit.factor;

  return (
    <div className="space-y-6">
      <div className="flex justify-center gap-2">
        {['volume', 'weight'].map(t => (
          <button
            key={t}
            onClick={() => {
              setType(t as 'volume' | 'weight');
              setFromUnit(conversions[t as 'volume' | 'weight'][0]);
              setToUnit(conversions[t as 'volume' | 'weight'][1]);
            }}
            className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-colors ${
              type === t ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Value</label>
          <input
            type="number"
            value={value}
            onChange={e => setValue(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">From</label>
            <select
              value={fromUnit.name}
              onChange={e => setFromUnit(conversions[type].find(u => u.name === e.target.value)!)}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
            >
              {conversions[type].map(u => (
                <option key={u.name} value={u.name}>{u.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">To</label>
            <select
              value={toUnit.name}
              onChange={e => setToUnit(conversions[type].find(u => u.name === e.target.value)!)}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
            >
              {conversions[type].map(u => (
                <option key={u.name} value={u.name}>{u.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Converted Value</div>
        <div className="text-5xl font-black mb-1">{result.toLocaleString(undefined, { maximumFractionDigits: 4 })}</div>
        <div className="text-lg opacity-90">{toUnit.name}</div>
      </div>
    </div>
  );
}
