import { useState, useEffect } from 'react';

export default function InternetSpeedTest() {
  const [status, setStatus] = useState<'idle' | 'testing' | 'done'>('idle');
  const [download, setDownload] = useState(0);
  const [upload, setUpload] = useState(0);
  const [ping, setPing] = useState(0);
  const [progress, setProgress] = useState(0);

  const runTest = () => {
    setStatus('testing');
    setDownload(0);
    setUpload(0);
    setPing(0);
    setProgress(0);

    // Simulate Ping
    setTimeout(() => {
      setPing(Math.floor(Math.random() * 50) + 5);
      setProgress(20);
    }, 1000);

    // Simulate Download
    let d = 0;
    const dInterval = setInterval(() => {
      d += Math.random() * 10;
      if (d > 100) d = 100 + Math.random() * 50;
      setDownload(d);
      setProgress(p => Math.min(60, p + 2));
    }, 100);

    setTimeout(() => {
      clearInterval(dInterval);
      setDownload(Math.floor(Math.random() * 100) + 50);
      setProgress(60);
      
      // Simulate Upload
      let u = 0;
      const uInterval = setInterval(() => {
        u += Math.random() * 5;
        if (u > 50) u = 50 + Math.random() * 20;
        setUpload(u);
        setProgress(p => Math.min(100, p + 2));
      }, 100);

      setTimeout(() => {
        clearInterval(uInterval);
        setUpload(Math.floor(Math.random() * 50) + 20);
        setProgress(100);
        setStatus('done');
      }, 3000);
    }, 3000);
  };

  return (
    <div className="space-y-8 py-8">
      <div className="relative w-64 h-64 mx-auto">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-zinc-100 dark:text-zinc-800"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={754}
            strokeDashoffset={754 - (754 * progress) / 100}
            className="text-indigo-600 transition-all duration-300 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {status === 'idle' ? (
            <button
              onClick={runTest}
              className="w-32 h-32 rounded-full bg-indigo-600 text-white font-black text-2xl shadow-xl shadow-indigo-200 dark:shadow-none hover:scale-105 transition-transform"
            >
              GO
            </button>
          ) : (
            <>
              <div className="text-5xl font-black text-zinc-900 dark:text-zinc-50">
                {status === 'testing' ? (progress < 60 ? download.toFixed(1) : upload.toFixed(1)) : download.toFixed(1)}
              </div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest mt-1">
                {status === 'testing' ? (progress < 60 ? 'Download' : 'Upload') : 'Mbps'}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Ping', value: ping, unit: 'ms' },
          { label: 'Download', value: download.toFixed(1), unit: 'Mbps' },
          { label: 'Upload', value: upload.toFixed(1), unit: 'Mbps' },
        ].map(item => (
          <div key={item.label} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 text-center shadow-sm">
            <div className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">{item.label}</div>
            <div className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{item.value}</div>
            <div className="text-[10px] text-zinc-400">{item.unit}</div>
          </div>
        ))}
      </div>

      {status === 'done' && (
        <button
          onClick={runTest}
          className="w-full py-4 bg-zinc-100 dark:bg-zinc-800 rounded-2xl text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          Test Again
        </button>
      )}
    </div>
  );
}
