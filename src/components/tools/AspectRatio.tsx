import { useState } from 'react';

export default function AspectRatio() {
  const [w1, setW1] = useState<number | ''>(1920);
  const [h1, setH1] = useState<number | ''>(1080);
  const [w2, setW2] = useState<number | ''>('');
  const [h2, setH2] = useState<number | ''>('');

  const calculateW2 = (h: number) => {
    if (w1 && h1 && h) {
      setW2(Math.round((Number(w1) / Number(h1)) * h * 100) / 100);
    }
  };

  const calculateH2 = (w: number) => {
    if (w1 && h1 && w) {
      setH2(Math.round((Number(h1) / Number(w1)) * w * 100) / 100);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
        <h3 className="text-sm font-medium text-zinc-500 mb-4 uppercase tracking-wider">Original Ratio</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="block text-xs text-zinc-500 mb-1">Width (W1)</label>
            <input type="number" value={w1} onChange={e => setW1(Number(e.target.value))} className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <div className="text-2xl font-light text-zinc-400 mt-4">:</div>
          <div className="flex-1">
            <label className="block text-xs text-zinc-500 mb-1">Height (H1)</label>
            <input type="number" value={h1} onChange={e => setH1(Number(e.target.value))} className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800">
        <h3 className="text-sm font-medium text-zinc-500 mb-4 uppercase tracking-wider">New Dimensions</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="block text-xs text-zinc-500 mb-1">Width (W2)</label>
            <input 
              type="number" 
              value={w2} 
              onChange={e => {
                const val = Number(e.target.value);
                setW2(val);
                calculateH2(val);
              }} 
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" 
            />
          </div>
          <div className="text-2xl font-light text-zinc-400 mt-4">:</div>
          <div className="flex-1">
            <label className="block text-xs text-zinc-500 mb-1">Height (H2)</label>
            <input 
              type="number" 
              value={h2} 
              onChange={e => {
                const val = Number(e.target.value);
                setH2(val);
                calculateW2(val);
              }} 
              className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" 
            />
          </div>
        </div>
      </div>
    </div>
  );
}
