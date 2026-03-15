import { useState } from 'react';

export default function SalaryCalculator() {
  const [grossSalary, setGrossSalary] = useState<number | ''>(60000);
  const [payPeriod, setPayPeriod] = useState<'annual' | 'monthly' | 'weekly'>('annual');
  const [taxRate, setTaxRate] = useState<number | ''>(20);
  const [deductions, setDeductions] = useState<number | ''>(200); // Monthly deductions

  const calculate = () => {
    const gross = Number(grossSalary);
    const tax = Number(taxRate) / 100;
    const ded = Number(deductions);

    let annualGross = gross;
    if (payPeriod === 'monthly') annualGross = gross * 12;
    if (payPeriod === 'weekly') annualGross = gross * 52;

    const annualTax = annualGross * tax;
    const annualDeductions = ded * 12;
    const annualNet = annualGross - annualTax - annualDeductions;

    return {
      annual: annualNet,
      monthly: annualNet / 12,
      weekly: annualNet / 52,
      taxAmount: annualTax
    };
  };

  const { annual, monthly, weekly, taxAmount } = calculate();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Gross Salary</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={grossSalary}
              onChange={e => setGrossSalary(e.target.value === '' ? '' : Number(e.target.value))}
              className="flex-1 p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-xl font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <select
              value={payPeriod}
              onChange={e => setPayPeriod(e.target.value as any)}
              className="p-4 bg-zinc-100 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
            >
              <option value="annual">Annual</option>
              <option value="monthly">Monthly</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Tax Rate (%)</label>
            <input
              type="number"
              value={taxRate}
              onChange={e => setTaxRate(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Monthly Deductions ($)</label>
            <input
              type="number"
              value={deductions}
              onChange={e => setDeductions(e.target.value === '' ? '' : Number(e.target.value))}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none">
          <div className="text-xs opacity-80 uppercase tracking-widest mb-2 text-center">Net Take-Home Pay</div>
          <div className="text-center">
            <div className="text-5xl font-black mb-1">${monthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <div className="text-sm opacity-90">per month</div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-[10px] opacity-60 uppercase tracking-widest mb-1">Annual Net</div>
              <div className="text-xl font-bold">${annual.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </div>
            <div>
              <div className="text-[10px] opacity-60 uppercase tracking-widest mb-1">Weekly Net</div>
              <div className="text-xl font-bold">${weekly.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </div>
          </div>
          <div className="mt-4 text-center text-xs opacity-60 italic">
            Estimated Annual Tax: ${taxAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </div>
        </div>
      </div>
    </div>
  );
}
