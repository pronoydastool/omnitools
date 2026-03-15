import { useState } from 'react';

export default function TextTools() {
  const [text, setText] = useState('');

  const wordCount = text.trim().split(/\s+/).filter(w => w.length > 0).length;
  const charCount = text.length;
  const charNoSpace = text.replace(/\s/g, '').length;

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text here..."
        className="w-full h-40 p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl resize-none focus:ring-2 focus:ring-indigo-500 outline-none text-zinc-900 dark:text-zinc-100"
      />
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-center">
          <div className="text-2xl font-bold">{wordCount}</div>
          <div className="text-xs text-zinc-500 uppercase tracking-wider">Words</div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-center">
          <div className="text-2xl font-bold">{charCount}</div>
          <div className="text-xs text-zinc-500 uppercase tracking-wider">Chars</div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-center">
          <div className="text-2xl font-bold">{charNoSpace}</div>
          <div className="text-xs text-zinc-500 uppercase tracking-wider">No Spaces</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setText(text.toUpperCase())} className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700">UPPERCASE</button>
        <button onClick={() => setText(text.toLowerCase())} className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700">lowercase</button>
        <button onClick={() => setText(text.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' '))} className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-700">Title Case</button>
        <button onClick={() => { navigator.clipboard.writeText(text); }} className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-xl text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-900/50">Copy</button>
        <button onClick={() => setText('')} className="px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-xl text-sm font-medium hover:bg-red-200 dark:hover:bg-red-900/50">Clear</button>
      </div>
    </div>
  );
}
