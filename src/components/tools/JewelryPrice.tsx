import { useState } from 'react';

export default function JewelryPrice() {
  const [metal, setMetal] = useState<'gold' | 'silver'>('gold');
  const [weight, setWeight] = useState<number | ''>(10);
  const [purity, setPurity] = useState(24); // Karats for gold, % for silver
  const [marketPrice, setMarketPrice] = useState<number | ''>(2000); // Price per oz

  const calculatePrice = () => {
    const w = Number(weight);
    const p = Number(marketPrice);
    if (!w || !p) return 0;

    // 1 troy oz = 31.1035 grams
    const weightInOz = w / 31.1035;
    const purityFactor = metal === 'gold' ? purity / 24 : purity / 100;
    
    return weightInOz * p * purityFactor;
  };

  const totalPrice = calculatePrice();

  return (
    <div className="space-y-6">
      <div className="flex justify-center gap-2">
        {['gold', 'silver'].map(m => (
          <button
            key={m}
            onClick={() => {
              setMetal(m as 'gold' | 'silver');
              setMarketPrice(m === 'gold' ? 2000 : 25);
              setPurity(m === 'gold' ? 24 : 92.5);
            }}
            className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-colors ${
              metal === m ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Weight (Grams)</label>
          <input
            type="number"
            value={weight}
            onChange={e => setWeight(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">
            {metal === 'gold' ? 'Purity (Karats)' : 'Purity (%)'}
          </label>
          {metal === 'gold' ? (
            <div className="grid grid-cols-4 gap-2">
              {[10, 14, 18, 22, 24].map(k => (
                <button
                  key={k}
                  onClick={() => setPurity(k)}
                  className={`py-2 rounded-xl text-xs font-bold transition-colors ${
                    purity === k ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
                  }`}
                >
                  {k}K
                </button>
              ))}
            </div>
          ) : (
            <input
              type="number"
              value={purity}
              onChange={e => setPurity(Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          )}
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Market Price (per Troy Oz)</label>
          <input
            type="number"
            value={marketPrice}
            onChange={e => setMarketPrice(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Estimated Value</div>
        <div className="text-5xl font-black mb-1">${totalPrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        <div className="text-sm opacity-90 italic">Based on current inputs</div>
      </div>
    </div>
  );
}
