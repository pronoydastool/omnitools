import { useState, useEffect } from 'react';
import { Clock, Globe } from 'lucide-react';

export default function WorldTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const cities = [
    { name: 'Local', tz: Intl.DateTimeFormat().resolvedOptions().timeZone },
    { name: 'London', tz: 'Europe/London' },
    { name: 'New York', tz: 'America/New_York' },
    { name: 'Tokyo', tz: 'Asia/Tokyo' },
    { name: 'Dubai', tz: 'Asia/Dubai' },
    { name: 'Sydney', tz: 'Australia/Sydney' },
  ];

  return (
    <div className="space-y-4">
      {cities.map(city => {
        const cityTime = new Date(time.toLocaleString('en-US', { timeZone: city.tz }));
        return (
          <div key={city.name} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl text-indigo-600 dark:text-indigo-400">
                {city.name === 'Local' ? <Clock className="w-6 h-6" /> : <Globe className="w-6 h-6" />}
              </div>
              <div>
                <div className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{city.name}</div>
                <div className="text-xs text-zinc-500">{city.tz}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-mono font-bold text-zinc-900 dark:text-zinc-50">
                {cityTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
              </div>
              <div className="text-xs text-zinc-400">
                {cityTime.toLocaleDateString([], { month: 'short', day: 'numeric' })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
