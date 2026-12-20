import React, { useState } from 'react';
import { Hash, Copy, Check, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { normalizeUnicodeDigits } from './QRWrapper';
import { useSettings } from '../../context/SettingsContext';

// Helper for Roman numeral conversions
function toRoman(num: number): string {
  if (isNaN(num) || num <= 0 || num > 3999) return 'Please enter an integer between 1 and 3999';
  const val = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  const syb = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];
  let roman = '';
  let n = Math.floor(num);
  for (let i = 0; i < val.length; i++) {
    while (n >= val[i]) {
      roman += syb[i];
      n -= val[i];
    }
  }
  return roman;
}

function fromRoman(str: string): number | string {
  const romanMap: Record<string, number> = {
    I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000
  };
  const clean = str.toUpperCase().trim();
  if (!clean) return 'Enter Roman numeral';
  let total = 0;
  for (let i = 0; i < clean.length; i++) {
    const curr = romanMap[clean[i]];
    if (curr === undefined) return 'Invalid Roman numeral';
    const next = romanMap[clean[i + 1]] || 0;
    if (curr < next) {
      total -= curr;
    } else {
      total += curr;
    }
  }
  return total;
}

function decimalToFraction(val: number): string {
  if (isNaN(val)) return '0';
  if (Number.isInteger(val)) return `${val}/1`;
  const tolerance = 1.0E-6;
  let h1 = 1, h2 = 0, k1 = 0, k2 = 1;
  let b = val;
  do {
    const a = Math.floor(b);
    let aux = h1;
    h1 = a * h1 + h2;
    h2 = aux;
    aux = k1;
    k1 = a * k1 + k2;
    k2 = aux;
    b = 1 / (b - a);
  } while (Math.abs(val - h1 / k1) > val * tolerance && k1 < 100000);

  return `${h1} / ${k1}`;
}

export default function NumberWrapper({ toolId }: { toolId: string }) {
  const { t } = useTranslation();
  const { playSound, triggerHaptic } = useSettings();
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [regenCount, setRegenCount] = useState(0);
  const [copied, setCopied] = useState(false);

  const handleInput = (key: string, value: string) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const getCleanVal = (key: string) => {
    const raw = inputs[key] || '';
    const norm = normalizeUnicodeDigits(raw.trim());
    return { raw, norm, num: parseFloat(norm) || 0 };
  };

  const calculateResult = () => {
    const aObj = getCleanVal('a');
    const bObj = getCleanVal('b');
    const cObj = getCleanVal('c');
    const a = aObj.num;
    const b = bObj.num;
    const c = cObj.num;
    const str = aObj.norm;

    switch (toolId) {
      case 'hcf':
      case 'gcd-lcm': {
        const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
        const g = gcd(Math.abs(Math.round(a)), Math.abs(Math.round(b))) || 1;
        const l = (Math.abs(Math.round(a)) * Math.abs(Math.round(b))) / g;
        return { GCD: g, LCM: l };
      }
      case 'lcm': {
        const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
        const g = gcd(Math.abs(Math.round(a)), Math.abs(Math.round(b))) || 1;
        return { LCM: (Math.abs(Math.round(a)) * Math.abs(Math.round(b))) / g };
      }
      case 'prime-checker': {
        const n = Math.round(a);
        if (n < 2) return 'Not Prime';
        if (n === 2 || n === 3) return 'Prime Number';
        if (n % 2 === 0 || n % 3 === 0) return 'Not Prime';
        for (let i = 5; i * i <= n; i += 6) {
          if (n % i === 0 || n % (i + 2) === 0) return 'Not Prime';
        }
        return 'Prime Number';
      }
      case 'factorization': {
        let n = Math.floor(Math.abs(a));
        if (n <= 1) return n === 1 ? '1' : 'None';
        const factors: number[] = [];
        while (n % 2 === 0) {
          factors.push(2);
          n /= 2;
        }
        for (let i = 3; i * i <= n; i += 2) {
          while (n % i === 0) {
            factors.push(i);
            n /= i;
          }
        }
        if (n > 1) factors.push(n);
        return factors.join(' × ') || 'None';
      }
      case 'quadratic': {
        const d = b * b - 4 * a * c;
        if (a === 0) return { Result: 'Not a quadratic equation (a = 0)' };
        if (d < 0) {
          const real = (-b / (2 * a)).toFixed(4);
          const imag = (Math.sqrt(-d) / (2 * a)).toFixed(4);
          return {
            Root1: `${real} + ${imag}i`,
            Root2: `${real} - ${imag}i`,
            Discriminant: d.toFixed(4)
          };
        }
        const root1 = (-b + Math.sqrt(d)) / (2 * a);
        const root2 = (-b - Math.sqrt(d)) / (2 * a);
        return { Root1: root1.toFixed(4), Root2: root2.toFixed(4), Discriminant: d.toFixed(4) };
      }
      case 'equation-solver':
        // ax + b = c
        if (a === 0) return { x: b === c ? 'Infinite Solutions' : 'No Solution' };
        return { x: ((c - b) / a).toFixed(4) };
      case 'binary-converter': {
        const intA = Math.floor(a);
        return { 
          Decimal: intA.toString(),
          Binary: intA.toString(2), 
          Octal: intA.toString(8), 
          Hexadecimal: intA.toString(16).toUpperCase() 
        };
      }
      case 'roman-numeral': {
        if (!aObj.raw) return 'Enter a number or Roman numeral';
        if (/^\d+$/.test(aObj.norm)) {
          return {
            'Roman Numeral': toRoman(parseInt(aObj.norm, 10)),
            'Decimal Value': aObj.norm
          };
        }
        const parsed = fromRoman(aObj.raw);
        return {
          'Decimal Value': typeof parsed === 'number' ? parsed.toString() : parsed,
          'Input Roman': aObj.raw.toUpperCase()
        };
      }
      case 'random-number': {
        const min = Math.min(a, b);
        const max = Math.max(a, b);
        return Math.floor(Math.random() * (max - min + 1) + min).toString();
      }
      case 'scientific-notation': {
        if (!str) return '0';
        const num = parseFloat(str);
        if (isNaN(num)) return 'Invalid Number';
        return num.toExponential();
      }
      case 'number-formatter': {
        if (!str) return '0';
        const num = parseFloat(str);
        if (isNaN(num)) return 'Invalid Number';
        return {
          'US Format': new Intl.NumberFormat('en-US').format(num),
          'Indian Format': new Intl.NumberFormat('en-IN').format(num),
          'Currency (USD)': new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num),
          'Compact': new Intl.NumberFormat('en-US', { notation: 'compact' }).format(num),
        };
      }
      case 'random-choice': {
        const choices = aObj.raw.split(/,|\n/).map(c => c.trim()).filter(Boolean);
        if (choices.length === 0) return 'No choices entered';
        const randomIndex = Math.floor(Math.random() * choices.length);
        return choices[randomIndex];
      }
      case 'fraction-to-decimal':
        if (b === 0) return 'Cannot divide by zero';
        return (a / b).toFixed(6);
      case 'decimal-to-fraction':
        return decimalToFraction(a);
      default:
        return str || '0';
    }
  };

  const getFields = () => {
    switch (toolId) {
      case 'hcf':
      case 'lcm':
      case 'gcd-lcm': return ['a (Number 1)', 'b (Number 2)'];
      case 'quadratic': return ['a (x² coeff)', 'b (x coeff)', 'c (constant)'];
      case 'equation-solver': return ['a (x multiplier)', 'b (add/sub)', 'c (Target Result)'];
      case 'random-number': return ['a (Min)', 'b (Max)'];
      case 'scientific-notation': return ['a (Number)'];
      case 'number-formatter': return ['a (Number)'];
      case 'random-choice': return ['a (Choices: comma or newline separated)'];
      case 'fraction-to-decimal': return ['a (Numerator)', 'b (Denominator)'];
      case 'roman-numeral': return ['a (Number or Roman: e.g. 1994 or MCMXCIV)'];
      case 'decimal-to-fraction': return ['a (Decimal: e.g. 0.75)'];
      default: return ['a (Value)'];
    }
  };

  const fields = getFields();
  const result = calculateResult();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    playSound('success');
    triggerHaptic(40);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4 max-w-md mx-auto">
      {/* Input Cards */}
      <div className="bg-white dark:bg-zinc-900/90 p-5 rounded-3xl shadow-xs border border-slate-100 dark:border-zinc-800/80 space-y-3">
        {fields.map((field, idx) => {
          const key = ['a', 'b', 'c'][idx];
          
          if (toolId === 'random-choice' && key === 'a') {
            return (
              <div key={key} className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  {field}
                </label>
                <textarea
                  value={inputs[key] || ''}
                  onChange={(e) => handleInput(key, e.target.value)}
                  rows={4}
                  className="w-full text-xs font-medium bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-2xl p-3.5 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
                  placeholder="e.g. Option A, Option B, Option C&#10;Or separate by new lines"
                />
              </div>
            );
          }

          return (
            <div key={key} className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-600 dark:text-zinc-400">
                {field}
              </label>
              <input
                type={toolId === 'roman-numeral' ? 'text' : 'text'}
                inputMode={toolId === 'roman-numeral' ? 'text' : 'decimal'}
                value={inputs[key] || ''}
                onChange={(e) => handleInput(key, e.target.value)}
                className="w-full text-sm font-bold bg-slate-50 dark:bg-zinc-800/80 border border-slate-200 dark:border-zinc-700/80 rounded-2xl py-3 px-4 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="Enter value"
              />
            </div>
          );
        })}
      </div>

      {/* Result Card */}
      <div className="bg-white dark:bg-zinc-900/90 p-5 rounded-3xl shadow-xs border border-slate-100 dark:border-zinc-800/80 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
            <Hash size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Calculation Result</span>
          </div>
          {(toolId === 'random-number' || toolId === 'random-choice') && (
            <button
              onClick={() => {
                playSound('tap');
                triggerHaptic(25);
                setRegenCount(c => c + 1);
              }}
              className="text-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-xl font-bold hover:bg-emerald-100 transition-colors"
            >
              Re-roll
            </button>
          )}
        </div>

        {typeof result === 'object' ? (
          <div className="space-y-2 pt-1">
            {Object.entries(result).map(([k, v]) => (
              <div key={k} className="flex justify-between items-center py-2.5 px-3.5 bg-slate-50 dark:bg-zinc-800/60 rounded-xl border border-slate-100 dark:border-zinc-800/60">
                <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">{k}</span>
                <span className="font-mono font-extrabold text-sm text-zinc-900 dark:text-zinc-100 select-all">{v}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-4 text-center">
            <span className="text-3xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400 select-all">
              {result}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
