import { useState } from 'react';

const awgData = [
  { gauge: '0000 (4/0)', diameter: '11.684', area: '107.2', resistance: '0.1608' },
  { gauge: '000 (3/0)', diameter: '10.404', area: '85.0', resistance: '0.2028' },
  { gauge: '00 (2/0)', diameter: '9.266', area: '67.4', resistance: '0.2557' },
  { gauge: '0 (1/0)', diameter: '8.252', area: '53.5', resistance: '0.3224' },
  { gauge: '1', diameter: '7.348', area: '42.4', resistance: '0.4066' },
  { gauge: '2', diameter: '6.544', area: '33.6', resistance: '0.5127' },
  { gauge: '4', diameter: '5.189', area: '21.2', resistance: '0.8152' },
  { gauge: '6', diameter: '4.115', area: '13.3', resistance: '1.296' },
  { gauge: '8', diameter: '3.264', area: '8.37', resistance: '2.061' },
  { gauge: '10', diameter: '2.588', area: '5.26', resistance: '3.277' },
  { gauge: '12', diameter: '2.053', area: '3.31', resistance: '5.211' },
  { gauge: '14', diameter: '1.628', area: '2.08', resistance: '8.285' },
  { gauge: '16', diameter: '1.291', area: '1.31', resistance: '13.17' },
  { gauge: '18', diameter: '1.024', area: '0.823', resistance: '20.95' },
  { gauge: '20', diameter: '0.812', area: '0.518', resistance: '33.31' },
  { gauge: '22', diameter: '0.644', area: '0.326', resistance: '52.96' },
  { gauge: '24', diameter: '0.511', area: '0.205', resistance: '84.22' },
];

export default function WireSize() {
  const [selected, setSelected] = useState(awgData[10]);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-4">Select AWG Gauge</label>
        <div className="grid grid-cols-4 gap-2">
          {awgData.map(item => (
            <button
              key={item.gauge}
              onClick={() => setSelected(item)}
              className={`p-3 rounded-xl text-sm font-bold border-2 transition-all ${
                selected.gauge === item.gauge 
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' 
                  : 'border-transparent bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {item.gauge}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {[
          { label: 'Diameter', value: selected.diameter, unit: 'mm' },
          { label: 'Cross Section Area', value: selected.area, unit: 'mm²' },
          { label: 'Resistance', value: selected.resistance, unit: 'Ω/km' },
        ].map(item => (
          <div key={item.label} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-between shadow-sm">
            <div className="text-sm font-medium text-zinc-500">{item.label}</div>
            <div className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {item.value} <span className="text-sm font-normal text-zinc-400">{item.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 rounded-3xl text-indigo-600 dark:text-indigo-400 text-sm italic">
        * Resistance values are for copper wire at 20°C.
      </div>
    </div>
  );
}
