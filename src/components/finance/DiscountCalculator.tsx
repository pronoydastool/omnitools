import { useState } from 'react';

export default function DiscountCalculator() {
  const [price, setPrice] = useState<number | ''>(100);
  const [discount, setDiscount] = useState<number | ''>(20);

  const savings = (Number(price) * Number(discount)) / 100;
  const finalPrice = Number(price) - savings;

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Original Price ($)</label>
          <input 
            type="number" 
            value={price} 
            onChange={e => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Discount Percentage (%)</label>
          <input 
            type="number" 
            value={discount} 
            onChange={e => setDiscount(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">You Save</div>
          <div className="text-3xl font-bold text-green-500">${savings.toFixed(2)}</div>
        </div>
        <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg shadow-indigo-200 dark:shadow-none">
          <div className="text-xs opacity-80 uppercase tracking-wider mb-1">Final Price</div>
          <div className="text-3xl font-bold">${finalPrice.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}
