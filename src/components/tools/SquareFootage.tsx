import { useState } from 'react';

export default function SquareFootage() {
  const [length, setLength] = useState<number | ''>(10);
  const [width, setWidth] = useState<number | ''>(12);
  const [unit, setUnit] = useState<'ft' | 'm'>('ft');

  const area = Number(length) * Number(width);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="flex justify-center gap-2 mb-4">
          {['ft', 'm'].map(u => (
            <button
              key={u}
              onClick={() => setUnit(u as 'ft' | 'm')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-colors ${unit === u ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}
            >
              {u === 'ft' ? 'Feet' : 'Meters'}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Length ({unit})</label>
            <input 
              type="number" 
              value={length} 
              onChange={e => setLength(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Width ({unit})</label>
            <input 
              type="number" 
              value={width} 
              onChange={e => setWidth(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-wider mb-2">Total Area</div>
        <div className="text-5xl font-bold mb-2">{area.toLocaleString()}</div>
        <div className="text-lg opacity-90">Square {unit === 'ft' ? 'Feet' : 'Meters'}</div>
      </div>
    </div>
  );
}
