import { useState } from 'react';

export default function StockProfitCalculator() {
  const [buyPrice, setBuyPrice] = useState<number | ''>(150);
  const [sellPrice, setSellPrice] = useState<number | ''>(180);
  const [shares, setShares] = useState<number | ''>(100);
  const [buyCommission, setBuyCommission] = useState<number | ''>(5);
  const [sellCommission, setSellCommission] = useState<number | ''>(5);
  const [taxRate, setTaxRate] = useState<number | ''>(15);

  const calculate = () => {
    const b = Number(buyPrice);
    const s = Number(sellPrice);
    const n = Number(shares);
    const bc = Number(buyCommission);
    const sc = Number(sellCommission);
    const t = Number(taxRate) / 100;

    const totalBuy = (b * n) + bc;
    const totalSell = (s * n) - sc;
    const grossProfit = totalSell - totalBuy;
    const taxAmount = grossProfit > 0 ? grossProfit * t : 0;
    const netProfit = grossProfit - taxAmount;
    const roi = (netProfit / totalBuy) * 100;

    return { totalBuy, totalSell, grossProfit, taxAmount, netProfit, roi };
  };

  const { totalBuy, totalSell, grossProfit, taxAmount, netProfit, roi } = calculate();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Buy Price ($)</label>
            <input
              type="number"
              value={buyPrice}
              onChange={e => setBuyPrice(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Sell Price ($)</label>
            <input
              type="number"
              value={sellPrice}
              onChange={e => setSellPrice(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Number of Shares</label>
          <input
            type="number"
            value={shares}
            onChange={e => setShares(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Buy Comm. ($)</label>
            <input
              type="number"
              value={buyCommission}
              onChange={e => setBuyCommission(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Sell Comm. ($)</label>
            <input
              type="number"
              value={sellCommission}
              onChange={e => setSellCommission(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Capital Gains Tax (%)</label>
          <input
            type="number"
            value={taxRate}
            onChange={e => setTaxRate(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className={`p-8 rounded-3xl text-white shadow-xl text-center ${netProfit >= 0 ? 'bg-emerald-600 shadow-emerald-200' : 'bg-rose-600 shadow-rose-200'} dark:shadow-none`}>
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Net Profit/Loss</div>
        <div className="text-5xl font-black mb-1">${netProfit.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        <div className="text-sm font-bold opacity-90">{roi.toFixed(2)}% ROI</div>
        
        <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10 text-xs text-left">
          <div>
            <div className="opacity-60 uppercase tracking-widest mb-1">Total Cost</div>
            <div className="font-bold">${totalBuy.toLocaleString()}</div>
          </div>
          <div>
            <div className="opacity-60 uppercase tracking-widest mb-1">Total Sale</div>
            <div className="font-bold">${totalSell.toLocaleString()}</div>
          </div>
          <div>
            <div className="opacity-60 uppercase tracking-widest mb-1">Gross Profit</div>
            <div className="font-bold">${grossProfit.toLocaleString()}</div>
          </div>
          <div>
            <div className="opacity-60 uppercase tracking-widest mb-1">Tax Amount</div>
            <div className="font-bold">${taxAmount.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
