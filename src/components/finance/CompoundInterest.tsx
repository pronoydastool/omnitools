import { useState } from 'react';

export default function CompoundInterest() {
  const [principal, setPrincipal] = useState('10000');
  const [rate, setRate] = useState('5');
  const [years, setYears] = useState('10');
  const [contribution, setContribution] = useState('100');
  const [frequency, setFrequency] = useState('12'); // Monthly

  const calculate = () => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(rate) / 100 || 0;
    const t = parseFloat(years) || 0;
    const c = parseFloat(contribution) || 0;
    const n = parseFloat(frequency) || 12;

    // Compound interest for principal
    const amountPrincipal = p * Math.pow(1 + r / n, n * t);
    
    // Future value of a series
    const amountContributions = c * ((Math.pow(1 + r / n, n * t) - 1) / (r / n));

    const total = amountPrincipal + amountContributions;
    const totalInvested = p + (c * n * t);
    const interestEarned = total - totalInvested;

    return { total, totalInvested, interestEarned };
  };

  const { total, totalInvested, interestEarned } = calculate();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-500 mb-2">Initial Investment ($)</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-zinc-500 mb-2">Interest Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-500 mb-2">Years</label>
            <input
              type="number"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-500 mb-2">Regular Contribution ($)</label>
          <input
            type="number"
            value={contribution}
            onChange={(e) => setContribution(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-500 mb-2">Contribution Frequency</label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 font-medium focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
          >
            <option value="12">Monthly</option>
            <option value="1">Annually</option>
            <option value="4">Quarterly</option>
          </select>
        </div>
      </div>

      <div className="bg-indigo-600 text-white p-6 rounded-3xl shadow-sm">
        <div className="text-sm font-medium text-indigo-200 mb-1">Future Value</div>
        <div className="text-4xl font-bold mb-4">${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-indigo-500">
          <div>
            <div className="text-xs text-indigo-200">Total Invested</div>
            <div className="font-semibold">${totalInvested.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
          <div>
            <div className="text-xs text-indigo-200">Interest Earned</div>
            <div className="font-semibold">${interestEarned.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
