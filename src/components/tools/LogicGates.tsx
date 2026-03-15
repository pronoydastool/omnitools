import { useState } from 'react';

const gates = [
  { name: 'AND', symbol: '⋅', logic: (a: boolean, b: boolean) => a && b },
  { name: 'OR', symbol: '+', logic: (a: boolean, b: boolean) => a || b },
  { name: 'XOR', symbol: '⊕', logic: (a: boolean, b: boolean) => a !== b },
  { name: 'NAND', symbol: '↑', logic: (a: boolean, b: boolean) => !(a && b) },
  { name: 'NOR', symbol: '↓', logic: (a: boolean, b: boolean) => !(a || b) },
  { name: 'XNOR', symbol: '⊙', logic: (a: boolean, b: boolean) => a === b },
];

export default function LogicGates() {
  const [selectedGate, setSelectedGate] = useState(gates[0]);
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);

  const result = selectedGate.logic(inputA, inputB);

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex flex-col items-center">
        <div className="flex items-center gap-8 mb-8">
          <div className="flex flex-col gap-4">
            <button 
              onClick={() => setInputA(!inputA)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl transition-colors ${inputA ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400'}`}
            >
              {inputA ? '1' : '0'}
            </button>
            <button 
              onClick={() => setInputB(!inputB)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl transition-colors ${inputB ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400'}`}
            >
              {inputB ? '1' : '0'}
            </button>
          </div>

          <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">{selectedGate.name}</div>
            <div className="text-zinc-400 text-sm">Gate</div>
          </div>

          <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-3xl shadow-lg ${result ? 'bg-green-500 text-white shadow-green-200' : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 shadow-none'}`}>
            {result ? '1' : '0'}
          </div>
        </div>

        <div className="w-full h-px bg-zinc-100 dark:bg-zinc-800 mb-6" />

        <div className="grid grid-cols-3 gap-2 w-full">
          {gates.map(gate => (
            <button
              key={gate.name}
              onClick={() => setSelectedGate(gate)}
              className={`p-3 rounded-xl text-xs font-bold transition-colors ${selectedGate.name === gate.name ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'}`}
            >
              {gate.name}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
        <h3 className="text-sm font-medium text-zinc-500 mb-4 uppercase tracking-wider">Truth Table</h3>
        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <div className="font-bold text-zinc-400">A</div>
          <div className="font-bold text-zinc-400">B</div>
          <div className="font-bold text-zinc-400">OUT</div>
          {[
            [false, false], [false, true], [true, false], [true, true]
          ].map(([a, b], i) => (
            <div key={i} className={`contents ${selectedGate.logic(a, b) === result && inputA === a && inputB === b ? 'text-indigo-600 font-bold' : 'text-zinc-500'}`}>
              <div className="p-2 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">{a ? '1' : '0'}</div>
              <div className="p-2 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">{b ? '1' : '0'}</div>
              <div className={`p-2 rounded-lg ${selectedGate.logic(a, b) ? 'bg-green-50 dark:bg-green-900/20 text-green-600' : 'bg-zinc-50 dark:bg-zinc-800/50'}`}>
                {selectedGate.logic(a, b) ? '1' : '0'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
