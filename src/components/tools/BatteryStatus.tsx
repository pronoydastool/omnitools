import { useState, useEffect } from 'react';
import { Battery, BatteryCharging, BatteryFull, BatteryLow, BatteryMedium, BatteryWarning } from 'lucide-react';

export default function BatteryStatus() {
  const [battery, setBattery] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((batt: any) => {
        setBattery({
          level: batt.level,
          charging: batt.charging,
          chargingTime: batt.chargingTime,
          dischargingTime: batt.dischargingTime
        });

        batt.addEventListener('levelchange', () => {
          setBattery((b: any) => ({ ...b, level: batt.level }));
        });
        batt.addEventListener('chargingchange', () => {
          setBattery((b: any) => ({ ...b, charging: batt.charging }));
        });
      });
    } else {
      setError('Battery Status API not supported on this device/browser.');
    }
  }, []);

  if (error) {
    return <div className="p-4 text-center text-red-500 bg-red-50 dark:bg-red-900/20 rounded-2xl">{error}</div>;
  }

  if (!battery) {
    return <div className="p-4 text-center text-zinc-500">Loading battery status...</div>;
  }

  const level = Math.round(battery.level * 100);
  
  let Icon = Battery;
  if (battery.charging) Icon = BatteryCharging;
  else if (level > 90) Icon = BatteryFull;
  else if (level > 50) Icon = BatteryMedium;
  else if (level > 20) Icon = BatteryLow;
  else Icon = BatteryWarning;

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-8 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
      <div className="relative">
        <Icon className={`w-32 h-32 ${battery.charging ? 'text-green-500' : level > 20 ? 'text-indigo-500' : 'text-red-500'}`} />
      </div>
      
      <div className="text-center space-y-2">
        <div className="text-5xl font-bold text-zinc-900 dark:text-zinc-50">{level}%</div>
        <div className="text-zinc-500 dark:text-zinc-400 font-medium">
          {battery.charging ? 'Charging' : 'Discharging'}
        </div>
      </div>
    </div>
  );
}
