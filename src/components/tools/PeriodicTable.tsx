import { useState } from 'react';

const elements = [
  { number: 1, symbol: 'H', name: 'Hydrogen', mass: '1.008', category: 'nonmetal', x: 1, y: 1 },
  { number: 2, symbol: 'He', name: 'Helium', mass: '4.0026', category: 'noble-gas', x: 18, y: 1 },
  { number: 3, symbol: 'Li', name: 'Lithium', mass: '6.94', category: 'alkali-metal', x: 1, y: 2 },
  { number: 4, symbol: 'Be', name: 'Beryllium', mass: '9.0122', category: 'alkaline-earth', x: 2, y: 2 },
  { number: 5, symbol: 'B', name: 'Boron', mass: '10.81', category: 'metalloid', x: 13, y: 2 },
  { number: 6, symbol: 'C', name: 'Carbon', mass: '12.011', category: 'nonmetal', x: 14, y: 2 },
  { number: 7, symbol: 'N', name: 'Nitrogen', mass: '14.007', category: 'nonmetal', x: 15, y: 2 },
  { number: 8, symbol: 'O', name: 'Oxygen', mass: '15.999', category: 'nonmetal', x: 16, y: 2 },
  { number: 9, symbol: 'F', name: 'Fluorine', mass: '18.998', category: 'halogen', x: 17, y: 2 },
  { number: 10, symbol: 'Ne', name: 'Neon', mass: '20.180', category: 'noble-gas', x: 18, y: 2 },
  { number: 11, symbol: 'Na', name: 'Sodium', mass: '22.990', category: 'alkali-metal', x: 1, y: 3 },
  { number: 12, symbol: 'Mg', name: 'Magnesium', mass: '24.305', category: 'alkaline-earth', x: 2, y: 3 },
  { number: 13, symbol: 'Al', name: 'Aluminum', mass: '26.982', category: 'post-transition', x: 13, y: 3 },
  { number: 14, symbol: 'Si', name: 'Silicon', mass: '28.085', category: 'metalloid', x: 14, y: 3 },
  { number: 15, symbol: 'P', name: 'Phosphorus', mass: '30.974', category: 'nonmetal', x: 15, y: 3 },
  { number: 16, symbol: 'S', name: 'Sulfur', mass: '32.06', category: 'nonmetal', x: 16, y: 3 },
  { number: 17, symbol: 'Cl', name: 'Chlorine', mass: '35.45', category: 'halogen', x: 17, y: 3 },
  { number: 18, symbol: 'Ar', name: 'Argon', mass: '39.948', category: 'noble-gas', x: 18, y: 3 },
  { number: 19, symbol: 'K', name: 'Potassium', mass: '39.098', category: 'alkali-metal', x: 1, y: 4 },
  { number: 20, symbol: 'Ca', name: 'Calcium', mass: '40.078', category: 'alkaline-earth', x: 2, y: 4 },
  // ... adding a few more key ones for brevity in this example, but a full table would have all 118
  { number: 26, symbol: 'Fe', name: 'Iron', mass: '55.845', category: 'transition-metal', x: 8, y: 4 },
  { number: 29, symbol: 'Cu', name: 'Copper', mass: '63.546', category: 'transition-metal', x: 11, y: 4 },
  { number: 30, symbol: 'Zn', name: 'Zinc', mass: '65.38', category: 'transition-metal', x: 12, y: 4 },
  { number: 47, symbol: 'Ag', name: 'Silver', mass: '107.87', category: 'transition-metal', x: 11, y: 5 },
  { number: 79, symbol: 'Au', name: 'Gold', mass: '196.97', category: 'transition-metal', x: 11, y: 6 },
  { number: 80, symbol: 'Hg', name: 'Mercury', mass: '200.59', category: 'transition-metal', x: 12, y: 6 },
  { number: 82, symbol: 'Pb', name: 'Lead', mass: '207.2', category: 'post-transition', x: 14, y: 6 },
  { number: 92, symbol: 'U', name: 'Uranium', mass: '238.03', category: 'actinide', x: 6, y: 9 },
];

const categoryColors: Record<string, string> = {
  'nonmetal': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  'noble-gas': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  'alkali-metal': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  'alkaline-earth': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  'metalloid': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  'halogen': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  'post-transition': 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300',
  'transition-metal': 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
  'actinide': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
};

export default function PeriodicTable() {
  const [selected, setSelected] = useState<typeof elements[0] | null>(null);

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto pb-4">
        <div className="grid grid-cols-18 gap-1 min-w-[800px]" style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))' }}>
          {elements.map(el => (
            <button
              key={el.number}
              onClick={() => setSelected(el)}
              style={{ gridColumn: el.x, gridRow: el.y }}
              className={`aspect-square flex flex-col items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 transition-transform active:scale-95 ${categoryColors[el.category] || 'bg-zinc-100 dark:bg-zinc-800'}`}
            >
              <span className="text-[10px] opacity-70">{el.number}</span>
              <span className="text-sm font-bold">{el.symbol}</span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{selected.name}</h3>
              <p className="text-zinc-500 capitalize">{selected.category.replace('-', ' ')}</p>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${categoryColors[selected.category]}`}>
              {selected.symbol}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Atomic Number</div>
              <div className="text-lg font-semibold">{selected.number}</div>
            </div>
            <div>
              <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Atomic Mass</div>
              <div className="text-lg font-semibold">{selected.mass} u</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
