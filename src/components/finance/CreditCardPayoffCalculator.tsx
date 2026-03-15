import { useState } from 'react';

export default function CreditCardPayoffCalculator() {
  const [balance, setBalance] = useState<number | ''>(5000);
  const [rate, setRate] = useState<number | ''>(19.99);
  const [monthlyPayment, setMonthlyPayment] = useState<number | ''>(200);

  const calculate = () => {
    const b = Number(balance);
    const r = (Number(rate) / 100) / 12;
    const p = Number(monthlyPayment);

    if (p <= b * r) return { months: Infinity, totalInterest: Infinity, totalPayment: Infinity };

    const months = -Math.log(1 - (b * r) / p) / Math.log(1 + r);
    const totalPayment = months * p;
    const totalInterest = totalPayment - b;

    return { months: Math.ceil(months), totalInterest, totalPayment };
  };

  const { months, totalInterest, totalPayment } = calculate();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Credit Card Balance ($)</label>
          <input
            type="number"
            value={balance}
            onChange={e => setBalance(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Interest Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={e => setRate(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Monthly Payment ($)</label>
            <input
              type="number"
              value={monthlyPayment}
              onChange={e => setMonthlyPayment(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      {months === Infinity ? (
        <div className="bg-rose-600 p-8 rounded-3xl text-white shadow-xl text-center">
          <div className="text-lg font-bold">Payment too low!</div>
          <div className="text-sm opacity-80">Your payment doesn't even cover the monthly interest. You will never pay off this debt at this rate.</div>
        </div>
      ) : (
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
          <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Time to Pay Off</div>
          <div className="text-5xl font-black mb-1">{months} <span className="text-2xl">Months</span></div>
          <div className="text-sm font-bold opacity-90">({(months / 12).toFixed(1)} Years)</div>
          
          <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10 text-xs text-left">
            <div>
              <div className="opacity-60 uppercase tracking-widest mb-1">Total Interest</div>
              <div className="font-bold">${totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </div>
            <div>
              <div className="opacity-60 uppercase tracking-widest mb-1">Total Payment</div>
              <div className="font-bold">${totalPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
