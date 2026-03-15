import { useState } from 'react';

const MORSE_CODE: Record<string, string> = {
  "A": ".-", "B": "-...", "C": "-.-.", "D": "-..", "E": ".", "F": "..-.", "G": "--.", "H": "....", "I": "..", "J": ".---", "K": "-.-", "L": ".-..", "M": "--", "N": "-.", "O": "---", "P": ".--.", "Q": "--.-", "R": ".-.", "S": "...", "T": "-", "U": "..-", "V": "...-", "W": ".--", "X": "-..-", "Y": "-.--", "Z": "--..",
  "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.", "0": "-----",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.", "!": "-.-.--", "/": "-..-.", "(": "-.--.", ")": "-.--.-", "&": ".-...", ":": "---...", ";": "-.-.-.", "=": "-...-", "+": ".-.-.", "-": "-....-", "_": "..--.-", "\"": ".-..-.", "$": "...-..-", "@": ".--.-."
};

const REVERSE_MORSE = Object.fromEntries(Object.entries(MORSE_CODE).map(([k, v]) => [v, k]));

export default function MorseConverter() {
  const [text, setText] = useState('');
  const [morse, setMorse] = useState('');

  const handleTextChange = (val: string) => {
    setText(val);
    const converted = val.toUpperCase().split('').map(char => {
      if (char === ' ') return '/';
      return MORSE_CODE[char] || char;
    }).join(' ');
    setMorse(converted);
  };

  const handleMorseChange = (val: string) => {
    setMorse(val);
    const converted = val.split(' ').map(code => {
      if (code === '/') return ' ';
      return REVERSE_MORSE[code] || code;
    }).join('');
    setText(converted);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Text</label>
        <textarea
          value={text}
          onChange={(e) => handleTextChange(e.target.value)}
          className="w-full h-32 p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl resize-none focus:ring-2 focus:ring-indigo-500 outline-none text-zinc-900 dark:text-zinc-100"
          placeholder="Enter text..."
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Morse Code</label>
        <textarea
          value={morse}
          onChange={(e) => handleMorseChange(e.target.value)}
          className="w-full h-32 p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl resize-none focus:ring-2 focus:ring-indigo-500 outline-none text-zinc-900 dark:text-zinc-100 font-mono"
          placeholder="Enter morse code (use / for spaces)..."
        />
      </div>
    </div>
  );
}
