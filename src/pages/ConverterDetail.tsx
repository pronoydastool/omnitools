import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowDownUp, Copy, Check } from 'lucide-react';
import Header from '../components/Header';
import { converters } from '../data/converters';

import { motion } from 'framer-motion';

export default function ConverterDetail() {
  const { id } = useParams();
  const category = converters.find(c => c.id === id);

  const [fromUnit, setFromUnit] = useState(category?.units[0]?.id || '');
  const [toUnit, setToUnit] = useState(category?.units[1]?.id || '');
  const [inputValue, setInputValue] = useState('1');
  const [copied, setCopied] = useState(false);

  if (!category) return <div>Not found</div>;

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const calculateResult = () => {
    if (!inputValue || isNaN(Number(inputValue))) return '';
    const val = Number(inputValue);
    const from = category.units.find(u => u.id === fromUnit);
    const to = category.units.find(u => u.id === toUnit);
    if (!from || !to) return '';

    let baseVal = 0;
    if (from.toBase) {
      baseVal = from.toBase(val);
    } else if (from.ratio) {
      baseVal = val * from.ratio;
    }

    let result = 0;
    if (to.fromBase) {
      result = to.fromBase(baseVal);
    } else if (to.ratio) {
      result = baseVal / to.ratio;
    }

    // Format to avoid long decimals
    return Number.isInteger(result) ? result.toString() : parseFloat(result.toFixed(6)).toString();
  };

  const result = calculateResult();

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-full bg-zinc-50 dark:bg-zinc-950"
    >
      <Header title={`${category.name} Converter`} showBack />
      
      <div className="p-4 max-w-md mx-auto mt-4 space-y-6">
        {/* From Section */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
          <label className="block text-sm font-medium text-zinc-500 mb-2">From</label>
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-4">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="text-4xl font-semibold bg-transparent border-none p-0 focus:ring-0 w-full outline-none"
              placeholder="0"
            />
          </div>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 font-medium focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
          >
            {category.units.map(u => (
              <option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center -my-3 relative z-10">
          <button
            onClick={handleSwap}
            className="bg-indigo-600 text-white p-3 rounded-full shadow-md hover:bg-indigo-700 transition-transform active:scale-90"
          >
            <ArrowDownUp size={20} />
          </button>
        </div>

        {/* To Section */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-zinc-500">To</label>
            <button onClick={handleCopy} className="text-zinc-400 hover:text-indigo-600 transition-colors">
              {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
            </button>
          </div>
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2 mb-4">
            <div className="text-4xl font-semibold text-indigo-600 dark:text-indigo-400 overflow-hidden text-ellipsis whitespace-nowrap">
              {result || '0'}
            </div>
          </div>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 font-medium focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
          >
            {category.units.map(u => (
              <option key={u.id} value={u.id}>{u.name} ({u.symbol})</option>
            ))}
          </select>
        </div>
      </div>
    </motion.div>
  );
}
