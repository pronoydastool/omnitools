import { useState } from 'react';

const clothesSizes = {
  tops: [
    { intl: 'XS', us: '0-2', uk: '4-6', eu: '32-34' },
    { intl: 'S', us: '4-6', uk: '8-10', eu: '36-38' },
    { intl: 'M', us: '8-10', uk: '12-14', eu: '40-42' },
    { intl: 'L', us: '12-14', uk: '16-18', eu: '44-46' },
    { intl: 'XL', us: '16-18', uk: '20-22', eu: '48-50' },
  ]
};

export default function ClothesSize() {
  const [selected, setSelected] = useState(clothesSizes.tops[1]);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-4">Select International Size</label>
        <div className="flex flex-wrap gap-2">
          {clothesSizes.tops.map(size => (
            <button
              key={size.intl}
              onClick={() => setSelected(size)}
              className={`px-6 py-3 rounded-xl text-sm font-bold border-2 transition-all ${selected.intl === size.intl ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'border-transparent bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'}`}
            >
              {size.intl}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {[
          { label: 'United States', value: selected.us },
          { label: 'United Kingdom', value: selected.uk },
          { label: 'Europe', value: selected.eu },
        ].map(item => (
          <div key={item.label} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-between shadow-sm">
            <div className="text-sm font-medium text-zinc-500">{item.label}</div>
            <div className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
