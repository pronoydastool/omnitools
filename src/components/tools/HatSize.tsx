import { useState } from 'react';

const hatSizes = [
  { cm: '54', us: '6 3/4', uk: '6 5/8', intl: 'S' },
  { cm: '55', us: '6 7/8', uk: '6 3/4', intl: 'S' },
  { cm: '56', us: '7', uk: '6 7/8', intl: 'M' },
  { cm: '57', us: '7 1/8', uk: '7', intl: 'M' },
  { cm: '58', us: '7 1/4', uk: '7 1/8', intl: 'L' },
  { cm: '59', us: '7 3/8', uk: '7 1/4', intl: 'L' },
  { cm: '60', us: '7 1/2', uk: '7 3/8', intl: 'XL' },
  { cm: '61', us: '7 5/8', uk: '7 1/2', intl: 'XL' },
  { cm: '62', us: '7 3/4', uk: '7 5/8', intl: 'XXL' },
];

export default function HatSize() {
  const [selected, setSelected] = useState(hatSizes[3]);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-4">Select Circumference (cm)</label>
        <div className="grid grid-cols-3 gap-2">
          {hatSizes.map(size => (
            <button
              key={size.cm}
              onClick={() => setSelected(size)}
              className={`p-3 rounded-xl text-sm font-bold border-2 transition-all ${
                selected.cm === size.cm 
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' 
                  : 'border-transparent bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {size.cm} cm
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {[
          { label: 'US Size', value: selected.us },
          { label: 'UK Size', value: selected.uk },
          { label: 'International', value: selected.intl },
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
