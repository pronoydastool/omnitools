import React, { useState } from 'react';
import { Copy, Trash2, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function TextWrapper({ toolId }: { toolId: string }) {
  const { t } = useTranslation();
  const [input, setInput] = useState('');
  const [find, setFind] = useState('');
  const [replace, setReplace] = useState('');

  const getResult = () => {
    switch (toolId) {
      case 'word-counter':
        return input.trim() ? input.trim().split(/\s+/).length.toString() : '0';
      case 'character-counter':
        return input.length.toString();
      case 'sentence-counter':
        return input.trim() ? input.split(/[.!?]+/).filter(Boolean).length.toString() : '0';
      case 'line-counter':
        return input ? input.split(/\r\n|\r|\n/).length.toString() : '0';
      case 'case-converter':
        return {
          upper: input.toUpperCase(),
          lower: input.toLowerCase(),
          title: input.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()),
        };
      case 'remove-extra-spaces':
        return input.replace(/\s+/g, ' ').trim();
      case 'remove-duplicate-lines':
        return Array.from(new Set(input.split('\n'))).join('\n');
      case 'text-sorter':
        return input.split('\n').sort().join('\n');
      case 'text-reverser':
        return input.split('').reverse().join('');
      case 'text-cleaner':
        return input.replace(/[^a-zA-Z0-9\s]/g, '');
      case 'find-replace':
        return input.split(find).join(replace);
      case 'text-extractor':
        return input.match(/\b\w+\b/g)?.join(', ') || '';
      default:
        return '';
    }
  };

  const result = getResult();
  const isCounters = ['word-counter', 'character-counter', 'sentence-counter', 'line-counter'].includes(toolId);
  const isCase = toolId === 'case-converter';

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {t('input_text', 'Input Text')}
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full h-32 p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
          placeholder={t('enter_text_here', 'Enter text here...')}
        />
      </div>

      {toolId === 'find-replace' && (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Find</label>
            <input
              type="text"
              value={find}
              onChange={(e) => setFind(e.target.value)}
              className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Replace</label>
            <input
              type="text"
              value={replace}
              onChange={(e) => setReplace(e.target.value)}
              className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl"
            />
          </div>
        </div>
      )}

      {isCounters ? (
        <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <div className="text-center">
            <div className="text-sm text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-medium mb-1">
              Result
            </div>
            <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">
              {result as string}
            </div>
          </div>
        </div>
      ) : isCase ? (
        <div className="space-y-4">
          {Object.entries(result as Record<string, string>).map(([key, val]) => (
            <div key={key} className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 capitalize">{key}</label>
              <div className="relative">
                <textarea
                  readOnly
                  value={val}
                  className="w-full h-24 p-3 pr-12 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl resize-none"
                />
                <button
                  onClick={() => navigator.clipboard.writeText(val)}
                  className="absolute top-3 right-3 p-2 text-zinc-400 hover:text-indigo-600 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <Copy size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {t('result', 'Result')}
          </label>
          <div className="relative">
            <textarea
              readOnly
              value={result as string}
              className="w-full h-32 p-3 pr-12 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl resize-none"
            />
            <button
              onClick={() => navigator.clipboard.writeText(result as string)}
              className="absolute top-3 right-3 p-2 text-zinc-400 hover:text-indigo-600 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <Copy size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
