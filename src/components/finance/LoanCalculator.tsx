import { useState } from 'react';

export default function LoanCalculator() {
  const [mode, setMode] = useState<'loan' | 'emi' | 'mortgage' | 'car'>('emi');
  const [amount, setAmount] = useState<number | ''>(250000);
  const [rate, setRate] = useState<number | ''>(7.5);
  const [time, setTime] = useState<number | ''>(30);
  const [downPayment, setDownPayment] = useState<number | ''>(50000);

  const calculate = () => {
    const a = Number(amount);
    const d = Number(downPayment);
    const r = Number(rate) / 100 / 12;
    const t = Number(time) * 12;

    const principal = a - d;
    const emi = (principal * r * Math.pow(1 + r, t)) / (Math.pow(1 + r, t) - 1);
    const totalPayment = emi * t;
    const totalInterest = totalPayment - principal;

    return { emi, totalPayment, totalInterest, principal };
  };

  const { emi, totalPayment, totalInterest, principal } = calculate();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-center gap-2">
        {['loan', 'emi', 'mortgage', 'car'].map(m => (
          <button
            key={m}
            onClick={() => {
              setMode(m as any);
              if (m === 'mortgage') { setAmount(250000); setTime(30); setDownPayment(50000); }
              if (m === 'car') { setAmount(30000); setTime(5); setDownPayment(5000); }
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-colors ${
              mode === m ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Total Amount ($)</label>
          <input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-2xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Down Payment ($)</label>
            <input
              type="number"
              value={downPayment}
              onChange={e => setDownPayment(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={e => setRate(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Time (Years)</label>
          <input
            type="number"
            value={time}
            onChange={e => setTime(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Monthly EMI</div>
        <div className="text-5xl font-black mb-1">${emi.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
        <div className="grid grid-cols-2 gap-4 mt-4 text-xs opacity-90">
          <div>
            <div className="uppercase tracking-widest opacity-60 mb-1">Total Interest</div>
            <div className="font-bold">${totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
          </div>
          <div>
            <div className="uppercase tracking-widest opacity-60 mb-1">Total Payment</div>
            <div className="font-bold">${totalPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
