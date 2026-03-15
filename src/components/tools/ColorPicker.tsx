import { useState } from 'react';

export default function ColorPicker() {
  const [hex, setHex] = useState('#4f46e5');

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgb = hexToRgb(hex);

  return (
    <div className="space-y-6">
      <div 
        className="w-full h-32 rounded-3xl shadow-inner transition-colors duration-200"
        style={{ backgroundColor: hex }}
      />
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Color Picker</label>
          <input 
            type="color" 
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            className="w-full h-12 rounded-xl cursor-pointer"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">HEX</label>
          <input 
            type="text" 
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        {rgb && (
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">RGB</label>
            <div className="w-full p-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 rounded-xl font-mono text-center">
              rgb({rgb.r}, {rgb.g}, {rgb.b})
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
