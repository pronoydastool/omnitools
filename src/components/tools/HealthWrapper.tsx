import React, { useState } from 'react';
import { Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function HealthWrapper({ toolId }: { toolId: string }) {
  const { t } = useTranslation();
  const [inputs, setInputs] = useState<Record<string, string>>({});

  const handleInput = (key: string, value: string) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const calculateResult = () => {
    const weight = parseFloat(inputs.weight || '0');
    const height = parseFloat(inputs.height || '0');
    const age = parseFloat(inputs.age || '0');
    const time = parseFloat(inputs.time || '0');
    const distance = parseFloat(inputs.distance || '0');

    switch (toolId) {
      case 'calorie-calculator':
        // Basic BMR calculation (Mifflin-St Jeor)
        return `BMR: ${(10 * weight + 6.25 * height - 5 * age + 5).toFixed(0)} kcal/day`;
      case 'water-intake':
        return `${(weight * 35).toFixed(0)} ml / day`;
      case 'walking-pace':
        if (time && distance) return `${(time / distance).toFixed(2)} min/km`;
        return '0 min/km';
      default:
        return '0';
    }
  };

  const getFields = () => {
    switch (toolId) {
      case 'calorie-calculator': return ['weight (kg)', 'height (cm)', 'age (years)'];
      case 'water-intake': return ['weight (kg)'];
      case 'walking-pace': return ['distance (km)', 'time (minutes)'];
      default: return [];
    }
  };

  const fields = getFields();
  const result = calculateResult();

  return (
    <div className="space-y-6">
      <div className="grid gap-4">
        {fields.map((field) => {
          const key = field.split(' ')[0];
          return (
            <div key={key} className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 capitalize">
                {field}
              </label>
              <input
                type="number"
                value={inputs[key] || ''}
                onChange={(e) => handleInput(key, e.target.value)}
                className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-indigo-500"
                placeholder="0"
              />
            </div>
          );
        })}
      </div>

      <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm text-center">
        <Activity className="mx-auto text-indigo-500 mb-2" size={32} />
        <h3 className="text-sm font-medium text-zinc-500 mb-1">Result</h3>
        <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">{result}</p>
      </div>
    </div>
  );
}
