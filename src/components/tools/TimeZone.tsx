import { useState, useEffect } from 'react';

const timeZones = [
  { name: 'UTC', offset: 0 },
  { name: 'London (GMT)', offset: 0 },
  { name: 'Paris (CET)', offset: 1 },
  { name: 'Dubai (GST)', offset: 4 },
  { name: 'New Delhi (IST)', offset: 5.5 },
  { name: 'Tokyo (JST)', offset: 9 },
  { name: 'Sydney (AEST)', offset: 10 },
  { name: 'New York (EST)', offset: -5 },
  { name: 'Los Angeles (PST)', offset: -8 },
];

export default function TimeZone() {
  const [time, setTime] = useState(new Date());
  const [fromZone, setFromZone] = useState(timeZones[0]);
  const [toZone, setToZone] = useState(timeZones[5]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const convertTime = (date: Date, from: typeof timeZones[0], to: typeof timeZones[0]) => {
    const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
    const fromTime = new Date(utc + (3600000 * from.offset));
    const toTime = new Date(utc + (3600000 * to.offset));
    return toTime;
  };

  const converted = convertTime(time, fromZone, toZone);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">From Time Zone</label>
            <select
              value={fromZone.name}
              onChange={e => setFromZone(timeZones.find(z => z.name === e.target.value)!)}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
            >
              {timeZones.map(z => (
                <option key={z.name} value={z.name}>{z.name} (UTC{z.offset >= 0 ? '+' : ''}{z.offset})</option>
              ))}
            </select>
          </div>
          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
            </div>
          </div>
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">To Time Zone</label>
            <select
              value={toZone.name}
              onChange={e => setToZone(timeZones.find(z => z.name === e.target.value)!)}
              className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
            >
              {timeZones.map(z => (
                <option key={z.name} value={z.name}>{z.name} (UTC{z.offset >= 0 ? '+' : ''}{z.offset})</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Time in {toZone.name}</div>
        <div className="text-5xl font-black mb-1">
          {converted.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>
        <div className="text-sm opacity-90">
          {converted.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>
    </div>
  );
}
