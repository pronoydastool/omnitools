import React, { useState } from 'react';
import { DollarSign } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function FinanceWrapper({ toolId }: { toolId: string }) {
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
      case 'percentage':
        // b is what % of a?
        return `${((b / a) * 100).toFixed(2)}%`;
      case 'profit-loss': {
        const profit = b - a;
        return {
          Amount: profit.toFixed(2),
          Percentage: ((profit / a) * 100).toFixed(2) + '%'
        };
      }
      case 'average-calc': {
        const vals = (inputs.a || '').split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
        if (!vals.length) return '0';
        return (vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(4);
      }
      case 'percent-increase':
        return `${(((b - a) / Math.abs(a)) * 100).toFixed(2)}%`;
      case 'gst-vat': {
        const amount = a;
        const rate = b;
        const tax = amount * (rate / 100);
        return {
          TaxAmount: tax.toFixed(2),
          TotalAmount: (amount + tax).toFixed(2)
        };
      }
      case 'simple-interest':
        // Principal, Rate, Time
        return {
          Interest: ((a * b * c) / 100).toFixed(2),
          TotalAmount: (a + ((a * b * c) / 100)).toFixed(2)
        };
      default:
        return '0';
    }
  };

  const getFields = () => {
    switch (toolId) {
      case 'percentage': return ['Total Value', 'Part Value'];
      case 'profit-loss': return ['Cost Price', 'Selling Price'];
      case 'average-calc': return ['Enter numbers (comma separated)'];
      case 'percent-increase': return ['Original Value', 'New Value'];
      case 'gst-vat': return ['Amount', 'Tax Rate (%)'];
      case 'simple-interest': return ['Principal', 'Rate (%)', 'Time (Years)'];
      default: return [];
    }
  };

  const fields = getFields();
  const result = calculateResult();

  return (
    <div className="space-y-6">
      <div className="grid gap-4">
        {fields.map((field, idx) => {
          const key = toolId === 'average-calc' ? 'a' : ['a', 'b', 'c'][idx];
          return (
            <div key={key} className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {field}
              </label>
              {toolId === 'average-calc' ? (
                <textarea
                  value={inputs[key] || ''}
                  onChange={(e) => handleInput(key, e.target.value)}
                  className="w-full h-24 p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl"
                  placeholder="e.g. 10, 20, 30"
                />
              ) : (
                <input
                  type="number"
                  value={inputs[key] || ''}
                  onChange={(e) => handleInput(key, e.target.value)}
                  className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl"
                  placeholder="0"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="flex items-center gap-2 mb-4 text-indigo-600 dark:text-indigo-400">
          <DollarSign size={20} />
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
