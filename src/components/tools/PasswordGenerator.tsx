import { useState } from 'react';
import { Copy, RefreshCw, Check } from 'lucide-react';

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let charset = 'abcdefghijklmnopqrstuvwxyz';
    if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeNumbers) charset += '0123456789';
    if (includeSymbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    let newPassword = '';
    for (let i = 0; i < length; i++) {
      newPassword += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(newPassword);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate on first load
  if (!password) generatePassword();

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-mono tracking-wider break-all text-indigo-600 dark:text-indigo-400">
            {password}
          </div>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={copyToClipboard}
            className="flex-1 flex items-center justify-center space-x-2 bg-zinc-100 dark:bg-zinc-800 py-3 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
            <span className="font-medium">{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <button
            onClick={generatePassword}
            className="flex-1 flex items-center justify-center space-x-2 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition-colors"
          >
            <RefreshCw size={18} />
            <span className="font-medium">Generate</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="font-medium">Length</label>
            <span className="text-indigo-600 font-bold">{length}</span>
          </div>
          <input
            type="range"
            min="8"
            max="32"
            value={length}
            onChange={(e) => { setLength(Number(e.target.value)); generatePassword(); }}
            className="w-full accent-indigo-600"
          />
        </div>

        <div className="space-y-4">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="font-medium">Uppercase Letters</span>
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => { setIncludeUppercase(e.target.checked); generatePassword(); }}
              className="w-5 h-5 accent-indigo-600 rounded"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="font-medium">Numbers</span>
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => { setIncludeNumbers(e.target.checked); generatePassword(); }}
              className="w-5 h-5 accent-indigo-600 rounded"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="font-medium">Symbols</span>
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => { setIncludeSymbols(e.target.checked); generatePassword(); }}
              className="w-5 h-5 accent-indigo-600 rounded"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
