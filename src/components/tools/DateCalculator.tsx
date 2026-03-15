import { useState } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

export default function DateCalculator() {
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  const calculateDiff = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    const days = diffDays % 30;

    return { totalDays: diffDays, years, months, days };
  };

  const diff = calculateDiff();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Start Date</label>
          <input 
            type="date" 
            value={startDate} 
            onChange={e => setStartDate(e.target.value)}
            className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">End Date</label>
          <input 
            type="date" 
            value={endDate} 
            onChange={e => setEndDate(e.target.value)}
            className="w-full p-3 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-wider mb-2">Difference</div>
        <div className="text-5xl font-bold mb-2">{diff.totalDays}</div>
        <div className="text-lg opacity-90">Days</div>
        
        <div className="mt-6 pt-6 border-t border-white/20 grid grid-cols-3 gap-4">
          <div>
            <div className="text-2xl font-bold">{diff.years}</div>
            <div className="text-[10px] uppercase opacity-70">Years</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{diff.months}</div>
            <div className="text-[10px] uppercase opacity-70">Months</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{diff.days}</div>
            <div className="text-[10px] uppercase opacity-70">Days</div>
          </div>
        </div>
      </div>
    </div>
  );
}
