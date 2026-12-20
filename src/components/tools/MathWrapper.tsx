import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function MathWrapper({ toolId }: { toolId: string }) {
  const { t } = useTranslation();
  const [inputs, setInputs] = useState<Record<string, string>>({});

  const handleInput = (key: string, value: string) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const calculateResult = () => {
    const a = parseFloat(inputs.a || '0');
    const b = parseFloat(inputs.b || '0');
    const c = parseFloat(inputs.c || '0');

    switch (toolId) {
      case 'pythagorean':
        if (inputs.a && inputs.b) return Math.sqrt(a*a + b*b).toFixed(4);
        if (inputs.a && inputs.c) return Math.sqrt(c*c - a*a).toFixed(4);
        if (inputs.b && inputs.c) return Math.sqrt(c*c - b*b).toFixed(4);
        return '0';
      case 'triangle-calc':
        // Area with base and height (a and b)
        return (0.5 * a * b).toFixed(4);
      case 'circle-calc':
        return {
          Area: (Math.PI * a * a).toFixed(4),
          Circumference: (2 * Math.PI * a).toFixed(4)
        };
      case 'rectangle-calc':
        return {
          Area: (a * b).toFixed(4),
          Perimeter: (2 * (a + b)).toFixed(4)
        };
      case 'square-calc':
        return {
          Area: (a * a).toFixed(4),
          Perimeter: (4 * a).toFixed(4)
        };
      case 'cube-calc':
        return {
          Volume: (a * a * a).toFixed(4),
          SurfaceArea: (6 * a * a).toFixed(4)
        };
      case 'sphere-calc':
        return {
          Volume: ((4/3) * Math.PI * Math.pow(a, 3)).toFixed(4),
          SurfaceArea: (4 * Math.PI * a * a).toFixed(4)
        };
      case 'cylinder-calc':
        return {
          Volume: (Math.PI * a * a * b).toFixed(4),
          SurfaceArea: (2 * Math.PI * a * b + 2 * Math.PI * a * a).toFixed(4)
        };
      case 'cone-calc':
        return {
          Volume: (Math.PI * a * a * (b / 3)).toFixed(4),
        };
      default:
        return '0';
    }
  };

  const getFields = () => {
    switch (toolId) {
      case 'pythagorean': return ['a (Leg)', 'b (Leg)', 'c (Hypotenuse)'];
      case 'triangle-calc': return ['a (Base)', 'b (Height)'];
      case 'circle-calc':
      case 'square-calc':
      case 'cube-calc':
      case 'sphere-calc': return ['a (Radius/Side)'];
      case 'rectangle-calc':
      case 'cylinder-calc':
      case 'cone-calc': return ['a (Radius/Base/Width)', 'b (Height/Length)'];
      default: return ['a', 'b'];
    }
  };

  const fields = getFields();
  const result = calculateResult();

  return (
    <div className="space-y-6">
      <div className="grid gap-4">
        {fields.map((field, idx) => {
          const key = ['a', 'b', 'c'][idx];
          return (
            <div key={key} className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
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

      <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="flex items-center gap-2 mb-4 text-indigo-600 dark:text-indigo-400">
          <Calculator size={20} />
          <h3 className="font-semibold">Results</h3>
        </div>
        {typeof result === 'object' ? (
          <div className="space-y-4">
            {Object.entries(result).map(([k, v]) => (
              <div key={k} className="flex justify-between items-center py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                <span className="text-zinc-600 dark:text-zinc-400">{k}</span>
                <span className="font-mono font-medium text-lg text-zinc-900 dark:text-zinc-100">{v}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4">
            <span className="text-4xl font-bold font-mono text-zinc-900 dark:text-zinc-100">{result}</span>
          </div>
        )}
      </div>
    </div>
  );
}
