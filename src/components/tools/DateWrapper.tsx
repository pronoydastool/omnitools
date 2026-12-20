import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function DateWrapper({ toolId }: { toolId: string }) {
  const { t } = useTranslation();
  const [date1, setDate1] = useState('');
  const [date2, setDate2] = useState('');

  const calculateResult = () => {
    if (!date1) return 'Select a date';
    const d1 = new Date(date1);
    const d2 = date2 ? new Date(date2) : new Date();

    switch (toolId) {
      case 'age-calculator': {
        let age = d2.getFullYear() - d1.getFullYear();
        const m = d2.getMonth() - d1.getMonth();
        if (m < 0 || (m === 0 && d2.getDate() < d1.getDate())) {
          age--;
        }
        return `${age} years old`;
      }
      case 'working-days': {
        if (!date2) return 'Select end date';
        let count = 0;
        const curDate = new Date(d1.getTime());
        while (curDate <= d2) {
          const dayOfWeek = curDate.getDay();
          if(dayOfWeek !== 0 && dayOfWeek !== 6) count++;
          curDate.setDate(curDate.getDate() + 1);
        }
        return `${count} working days`;
      }
      case 'countdown-timer': {
        const diff = d1.getTime() - new Date().getTime();
        if (diff < 0) return 'Date passed';
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        return `${days} days remaining`;
      }
      default:
        return '-';
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {toolId === 'age-calculator' ? 'Date of Birth' : 'Start Date / Target Date'}
        </label>
        <input
          type="date"
          value={date1}
          onChange={(e) => setDate1(e.target.value)}
          className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl"
        />
      </div>

      {toolId === 'working-days' && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">End Date</label>
          <input
            type="date"
            value={date2}
            onChange={(e) => setDate2(e.target.value)}
            className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl"
          />
        </div>
      )}

      <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm text-center">
        <Calendar className="mx-auto text-indigo-500 mb-2" size={32} />
        <h3 className="text-sm font-medium text-zinc-500 mb-1">Result</h3>
        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{calculateResult()}</p>
      </div>
    </div>
  );
}
