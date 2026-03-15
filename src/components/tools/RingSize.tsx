import { useState } from 'react';

const ringSizes = [
  { us: '3', mm: '14.1', uk: 'F', eu: '44' },
  { us: '4', mm: '14.9', uk: 'H', eu: '47' },
  { us: '5', mm: '15.7', uk: 'J 1/2', eu: '49' },
  { us: '6', mm: '16.5', uk: 'L 1/2', eu: '52' },
  { us: '7', mm: '17.3', uk: 'N 1/2', eu: '54' },
  { us: '8', mm: '18.1', uk: 'P 1/2', eu: '57' },
  { us: '9', mm: '19.0', uk: 'R 1/2', eu: '59' },
  { us: '10', mm: '19.8', uk: 'T 1/2', eu: '62' },
  { us: '11', mm: '20.6', uk: 'V 1/2', eu: '65' },
  { us: '12', mm: '21.4', uk: 'X 1/2', eu: '67' },
];

export default function RingSize() {
  const [selected, setSelected] = useState(ringSizes[4]);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-4">Select US Ring Size</label>
        <div className="grid grid-cols-5 gap-2">
          {ringSizes.map(size => (
            <button
              key={size.us}
              onClick={() => setSelected(size)}
              className={`p-3 rounded-xl text-sm font-bold border-2 transition-all ${
                selected.us === size.us 
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' 
                  : 'border-transparent bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {size.us}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {[
          { label: 'Diameter (mm)', value: selected.mm },
          { label: 'UK Size', value: selected.uk },
          { label: 'EU Size', value: selected.eu },
        ].map(item => (
          <div key={item.label} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-between shadow-sm">
            <div className="text-sm font-medium text-zinc-500">{item.label}</div>
            <div className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{item.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-3xl flex justify-center items-center">
        <div 
          className="rounded-full border-4 border-indigo-500 flex items-center justify-center text-[10px] text-zinc-400 font-mono"
          style={{ 
            width: `${Number(selected.mm) * 4}px`, 
            height: `${Number(selected.mm) * 4}px` 
          }}
        >
          {selected.mm}mm
        </div>
      </div>
    </div>
  );
}
