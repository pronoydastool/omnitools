import { useState } from 'react';

const colors = [
  { name: 'Black', color: '#000000', value: 0, multiplier: 1, tolerance: null },
  { name: 'Brown', color: '#8B4513', value: 1, multiplier: 10, tolerance: 1 },
  { name: 'Red', color: '#FF0000', value: 2, multiplier: 100, tolerance: 2 },
  { name: 'Orange', color: '#FFA500', value: 3, multiplier: 1000, tolerance: null },
  { name: 'Yellow', color: '#FFFF00', value: 4, multiplier: 10000, tolerance: null },
  { name: 'Green', color: '#008000', value: 5, multiplier: 100000, tolerance: 0.5 },
  { name: 'Blue', color: '#0000FF', value: 6, multiplier: 1000000, tolerance: 0.25 },
  { name: 'Violet', color: '#EE82EE', value: 7, multiplier: 10000000, tolerance: 0.1 },
  { name: 'Grey', color: '#808080', value: 8, multiplier: null, tolerance: 0.05 },
  { name: 'White', color: '#FFFFFF', value: 9, multiplier: null, tolerance: null },
  { name: 'Gold', color: '#D4AF37', value: null, multiplier: 0.1, tolerance: 5 },
  { name: 'Silver', color: '#C0C0C0', value: null, multiplier: 0.01, tolerance: 10 },
];

export default function ResistorCodes() {
  const [bands, setBands] = useState([colors[1], colors[0], colors[2], colors[10]]); // Brown, Black, Red, Gold (1k ohm)

  const calculateResistance = () => {
    const val = (bands[0].value! * 10 + bands[1].value!) * (bands[2].multiplier || 1);
    const tol = bands[3].tolerance;
    
    let formatted = val >= 1000000 ? (val / 1000000).toFixed(1) + 'M' : 
                    val >= 1000 ? (val / 1000).toFixed(1) + 'k' : 
                    val.toString();
    
    return `${formatted} Ω ±${tol}%`;
  };

  const updateBand = (index: number, color: typeof colors[0]) => {
    const newBands = [...bands];
    newBands[index] = color;
    setBands(newBands);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col items-center">
        {/* Resistor Visual */}
        <div className="relative w-64 h-12 bg-[#d1b48c] rounded-full flex items-center justify-around px-8 overflow-hidden">
          <div className="absolute left-0 w-8 h-1 bg-zinc-400 -translate-x-full" />
          <div className="absolute right-0 w-8 h-1 bg-zinc-400 translate-x-full" />
          {bands.map((band, i) => (
            <div 
              key={i} 
              className="w-3 h-full shadow-sm" 
              style={{ backgroundColor: band.color }}
            />
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Resistance</div>
          <div className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">{calculateResistance()}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {['1st Band', '2nd Band', 'Multiplier', 'Tolerance'].map((label, i) => (
          <div key={label} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-3">{label}</label>
            <div className="flex flex-wrap gap-2">
              {colors.filter(c => {
                if (i < 2) return c.value !== null;
                if (i === 2) return c.multiplier !== null;
                return c.tolerance !== null;
              }).map(c => (
                <button
                  key={c.name}
                  onClick={() => updateBand(i, c)}
                  className={`w-8 h-8 rounded-full border-2 transition-transform active:scale-90 ${bands[i].name === c.name ? 'border-indigo-600 scale-110' : 'border-transparent'}`}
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
