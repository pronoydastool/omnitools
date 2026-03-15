import { useState } from 'react';

export default function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState<number | ''>(30);
  const [retirementAge, setRetirementAge] = useState<number | ''>(65);
  const [currentSavings, setCurrentSavings] = useState<number | ''>(50000);
  const [monthlyContribution, setMonthlyContribution] = useState<number | ''>(1000);
  const [expectedReturn, setExpectedReturn] = useState<number | ''>(7);
  const [inflation, setInflation] = useState<number | ''>(3);

  const calculate = () => {
    const age = Number(currentAge);
    const retAge = Number(retirementAge);
    const savings = Number(currentSavings);
    const monthly = Number(monthlyContribution);
    const ret = Number(expectedReturn) / 100 / 12;
    const infl = Number(inflation) / 100 / 12;
    
    const months = (retAge - age) * 12;
    
    // Future value of current savings
    const fvSavings = savings * Math.pow(1 + ret, months);
    
    // Future value of monthly contributions
    const fvMonthly = monthly * ((Math.pow(1 + ret, months) - 1) / ret);
    
    const totalRetirementFund = fvSavings + fvMonthly;
    
    // Adjusted for inflation (Present Value of the future fund)
    const inflationAdjusted = totalRetirementFund / Math.pow(1 + (Number(inflation) / 100), retAge - age);

    return { totalRetirementFund, inflationAdjusted };
  };

  const { totalRetirementFund, inflationAdjusted } = calculate();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Current Age</label>
            <input
              type="number"
              value={currentAge}
              onChange={e => setCurrentAge(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Retirement Age</label>
            <input
              type="number"
              value={retirementAge}
              onChange={e => setRetirementAge(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Current Savings ($)</label>
          <input
            type="number"
            value={currentSavings}
            onChange={e => setCurrentSavings(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Monthly Contribution ($)</label>
          <input
            type="number"
            value={monthlyContribution}
            onChange={e => setMonthlyContribution(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Exp. Return (%)</label>
            <input
              type="number"
              value={expectedReturn}
              onChange={e => setExpectedReturn(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Inflation (%)</label>
            <input
              type="number"
              value={inflation}
              onChange={e => setInflation(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Total Fund at Retirement</div>
        <div className="text-5xl font-black mb-1">${totalRetirementFund.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        <div className="text-sm opacity-90 mt-2">
          Inflation Adjusted (Today's Value): <span className="font-bold">${inflationAdjusted.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
        </div>
      </div>
    </div>
  );
}
