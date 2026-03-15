import { useState } from 'react';

const colors = [
  { name: 'Black', value: 0, multiplier: 1, tolerance: null, color: '#000000' },
  { name: 'Brown', value: 1, multiplier: 10, tolerance: 1, color: '#8B4513' },
  { name: 'Red', value: 2, multiplier: 100, tolerance: 2, color: '#FF0000' },
  { name: 'Orange', value: 3, multiplier: 1000, tolerance: null, color: '#FFA500' },
  { name: 'Yellow', value: 4, multiplier: 10000, tolerance: null, color: '#FFFF00' },
  { name: 'Green', value: 5, multiplier: 100000, tolerance: 0.5, color: '#008000' },
  { name: 'Blue', value: 6, multiplier: 1000000, tolerance: 0.25, color: '#0000FF' },
  { name: 'Violet', value: 7, multiplier: 10000000, tolerance: 0.1, color: '#EE82EE' },
  { name: 'Gray', value: 8, multiplier: null, tolerance: 0.05, color: '#808080' },
  { name: 'White', value: 9, multiplier: null, tolerance: null, color: '#FFFFFF' },
  { name: 'Gold', value: null, multiplier: 0.1, tolerance: 5, color: '#FFD700' },
  { name: 'Silver', value: null, multiplier: 0.01, tolerance: 10, color: '#C0C0C0' },
];

export default function InductorCodes() {
  const [bands, setBands] = useState([colors[1], colors[0], colors[1], colors[10]]);

  const calculateValue = () => {
    const val = (bands[0].value! * 10 + bands[1].value!) * bands[2].multiplier!;
    const tolerance = bands[3].tolerance;
    return { val, tolerance };
  };

  const { val, tolerance } = calculateValue();

  const formatValue = (v: number) => {
    if (v >= 1000000) return (v / 1000000).toFixed(2) + ' H';
    if (v >= 1000) return (v / 1000).toFixed(2) + ' mH';
    return v.toFixed(2) + ' µH';
  };

  return (
    <div className="space-y-8 py-4">
      <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-3xl flex justify-center items-center gap-2 relative overflow-hidden h-32">
        <div className="absolute w-full h-4 bg-zinc-300 dark:bg-zinc-700 z-0" />
        <div className="w-32 h-16 bg-emerald-600 dark:bg-emerald-700 rounded-2xl z-10 flex justify-around items-center px-4 border-4 border-emerald-500">
          {bands.map((b, i) => (
            <div key={i} className="w-3 h-full" style={{ backgroundColor: b.color }} />
          ))}
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white text-center shadow-xl shadow-indigo-200 dark:shadow-none">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Inductance Value</div>
        <div className="text-4xl font-black mb-1">{formatValue(val)}</div>
        <div className="text-sm opacity-90">±{tolerance}% Tolerance</div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {['Band 1', 'Band 2', 'Multiplier', 'Tolerance'].map((label, i) => (
          <div key={i} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-3">{label}</div>
            <div className="flex flex-wrap gap-2">
              {colors
                .filter(c => (i < 2 ? c.value !== null : i === 2 ? c.multiplier !== null : c.tolerance !== null))
                .map(c => (
                  <button
                    key={c.name}
                    onClick={() => {
                      const newBands = [...bands];
                      newBands[i] = c;
                      setBands(newBands);
                    }}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      bands[i].name === c.name ? 'border-indigo-600 scale-125 z-10' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: c.color }}
                    title={c.name}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
