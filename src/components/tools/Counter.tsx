import { useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
      <div className="text-8xl font-bold text-zinc-900 dark:text-zinc-50">{count}</div>
      <div className="flex items-center gap-4">
        <button onClick={() => setCount(c => c - 1)} className="p-4 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
          <Minus className="w-8 h-8" />
        </button>
        <button onClick={() => setCount(0)} className="p-4 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
          <RotateCcw className="w-6 h-6" />
        </button>
        <button onClick={() => setCount(c => c + 1)} className="p-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white transition-colors">
          <Plus className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
