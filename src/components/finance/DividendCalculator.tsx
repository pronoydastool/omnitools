import { useState } from 'react';

export default function DividendCalculator() {
  const [stockPrice, setStockPrice] = useState<number | ''>(150);
  const [dividendPerShare, setDividendPerShare] = useState<number | ''>(4.5);
  const [shares, setShares] = useState<number | ''>(100);
  const [frequency, setFrequency] = useState(4); // Quarterly
  const [taxRate, setTaxRate] = useState<number | ''>(15);

  const calculate = () => {
    const p = Number(stockPrice);
    const d = Number(dividendPerShare);
    const n = Number(shares);
    const f = frequency;
    const t = Number(taxRate) / 100;

    const totalInvestment = p * n;
    const annualDividend = d * n;
    const yieldPercentage = (d / p) * 100;
    const taxAmount = annualDividend * t;
    const netAnnualDividend = annualDividend - taxAmount;

    return { totalInvestment, annualDividend, yieldPercentage, taxAmount, netAnnualDividend, perPeriod: netAnnualDividend / f };
  };

  const { totalInvestment, annualDividend, yieldPercentage, taxAmount, netAnnualDividend, perPeriod } = calculate();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Stock Price ($)</label>
            <input
              type="number"
              value={stockPrice}
              onChange={e => setStockPrice(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Annual Div/Share ($)</label>
            <input
              type="number"
              value={dividendPerShare}
              onChange={e => setDividendPerShare(e.target.value === '' ? '' : Number(e.target.value))}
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
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Frequency</label>
            <select
              value={frequency}
              onChange={e => setFrequency(Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
            >
              <option value={1}>Annually</option>
              <option value={2}>Semi-Annually</option>
              <option value={4}>Quarterly</option>
              <option value={12}>Monthly</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Dividend Tax (%)</label>
            <input
              type="number"
              value={taxRate}
              onChange={e => setTaxRate(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Net Annual Dividend</div>
        <div className="text-5xl font-black mb-1">${netAnnualDividend.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        <div className="text-sm font-bold opacity-90">{yieldPercentage.toFixed(2)}% Dividend Yield</div>
        
        <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10 text-xs text-left">
          <div>
            <div className="opacity-60 uppercase tracking-widest mb-1">Total Investment</div>
            <div className="font-bold">${totalInvestment.toLocaleString()}</div>
          </div>
          <div>
            <div className="opacity-60 uppercase tracking-widest mb-1">Gross Annual</div>
            <div className="font-bold">${annualDividend.toLocaleString()}</div>
          </div>
          <div>
            <div className="opacity-60 uppercase tracking-widest mb-1">Tax Amount</div>
            <div className="font-bold">${taxAmount.toLocaleString()}</div>
          </div>
          <div>
            <div className="opacity-60 uppercase tracking-widest mb-1">Per Payout</div>
            <div className="font-bold">${perPeriod.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
