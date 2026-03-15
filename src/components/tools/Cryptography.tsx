import { useState } from 'react';

export default function Cryptography() {
  const [input, setInput] = useState('');
  const [shift, setShift] = useState(3);
  const [mode, setMode] = useState<'caesar' | 'base64'>('caesar');

  const caesarCipher = (str: string, s: number) => {
    return str.split('').map(char => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + s) % 26 + 26) % 26 + 65);
      } else if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + s) % 26 + 26) % 26 + 97);
      }
      return char;
    }).join('');
  };

  const base64Encode = (str: string) => {
    try {
      return btoa(str);
    } catch (e) {
      return 'Invalid input for Base64';
    }
  };

  const base64Decode = (str: string) => {
    try {
      return atob(str);
    } catch (e) {
      return 'Invalid Base64 string';
    }
  };

  const output = mode === 'caesar' 
    ? caesarCipher(input, shift) 
    : base64Encode(input);

  return (
    <div className="space-y-6">
      <div className="flex justify-center gap-2">
        {['caesar', 'base64'].map(m => (
          <button
            key={m}
            onClick={() => setMode(m as 'caesar' | 'base64')}
            className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-colors ${
              mode === m ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div>
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Input Text</label>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            className="w-full p-4 bg-zinc-50 dark:bg-zinc-800 border-0 rounded-2xl text-lg focus:ring-2 focus:ring-indigo-500 outline-none h-32 resize-none"
            placeholder="Type something..."
          />
        </div>

        {mode === 'caesar' && (
          <div>
            <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Shift: {shift}</label>
            <input
              type="range"
              min="-25"
              max="25"
              value={shift}
              onChange={e => setShift(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        )}
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none">
        <div className="text-xs opacity-80 uppercase tracking-widest mb-2">Result</div>
        <div className="text-xl font-bold break-all">{output || '...'}</div>
        <button 
          onClick={() => navigator.clipboard.writeText(output)}
          className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-colors"
        >
          Copy to Clipboard
        </button>
      </div>

      {mode === 'base64' && (
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
          <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-2">Decode Base64</label>
          <button 
            onClick={() => setInput(base64Decode(input))}
            className="w-full py-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            Decode Current Input
          </button>
        </div>
      )}
    </div>
  );
}
