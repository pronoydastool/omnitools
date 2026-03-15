import { useState, useEffect } from 'react';
import { useSettings } from '../../context/SettingsContext';

export default function BMICalculator() {
  const { units: globalUnits } = useSettings();
  const [weight, setWeight] = useState('70');
  const [height, setHeight] = useState('170');
  const [unit, setUnit] = useState<'metric' | 'imperial'>(globalUnits);

  useEffect(() => {
    setUnit(globalUnits);
  }, [globalUnits]);

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h) return 0;

    if (unit === 'metric') {
      return w / ((h / 100) * (h / 100));
    } else {
      return (w / (h * h)) * 703;
    }
  };

  const bmi = calculateBMI();
  
  const getCategory = (bmi: number) => {
    if (bmi < 18.5) return { text: 'Underweight', color: 'text-blue-500' };
    if (bmi < 25) return { text: 'Normal', color: 'text-green-500' };
    if (bmi < 30) return { text: 'Overweight', color: 'text-yellow-500' };
    return { text: 'Obese', color: 'text-red-500' };
  };

  const category = getCategory(bmi);

  return (
    <div className="space-y-6">
      <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
        <button
          onClick={() => setUnit('metric')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${unit === 'metric' ? 'bg-white dark:bg-zinc-700 shadow-sm' : 'text-zinc-500'}`}
        >
          Metric (kg, cm)
        </button>
        <button
          onClick={() => setUnit('imperial')}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${unit === 'imperial' ? 'bg-white dark:bg-zinc-700 shadow-sm' : 'text-zinc-500'}`}
        >
          Imperial (lb, in)
        </button>
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 space-y-4">
        <div>
          <label className="block text-sm font-medium text-zinc-500 mb-2">
            Weight ({unit === 'metric' ? 'kg' : 'lbs'})
          </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-500 mb-2">
            Height ({unit === 'metric' ? 'cm' : 'inches'})
          </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 text-center">
        <div className="text-sm font-medium text-zinc-500 mb-2">Your BMI</div>
        <div className="text-5xl font-bold mb-2">{bmi > 0 ? bmi.toFixed(1) : '0.0'}</div>
        <div className={`text-lg font-semibold ${category.color}`}>
          {bmi > 0 ? category.text : '-'}
        </div>
      </div>
    </div>
  );
}
