import { useState, useEffect } from 'react';
import { Play, Pause, Square, Flag } from 'lucide-react';

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  useEffect(() => {
    let intervalId: number;
    if (isRunning) {
      intervalId = window.setInterval(() => setTime(t => t + 10), 10);
    }
    return () => clearInterval(intervalId);
  }, [isRunning]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  const handleLap = () => {
    if (isRunning) setLaps([time, ...laps]);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 text-center">
        <div className="text-6xl font-mono font-light tracking-tight text-indigo-600 dark:text-indigo-400">
          {formatTime(time)}
        </div>
      </div>

      <div className="flex justify-center space-x-4">
        {isRunning ? (
          <>
            <button onClick={() => setIsRunning(false)} className="w-16 h-16 flex items-center justify-center bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors">
              <Pause size={24} fill="currentColor" />
            </button>
            <button onClick={handleLap} className="w-16 h-16 flex items-center justify-center bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
              <Flag size={24} />
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setIsRunning(true)} className="w-16 h-16 flex items-center justify-center bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors">
              <Play size={24} fill="currentColor" className="ml-1" />
            </button>
            <button onClick={handleReset} className="w-16 h-16 flex items-center justify-center bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
              <Square size={24} fill="currentColor" />
            </button>
          </>
        )}
      </div>

      {laps.length > 0 && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 overflow-hidden">
          <div className="max-h-60 overflow-y-auto">
            {laps.map((lap, index) => (
              <div key={index} className="flex justify-between items-center p-4 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                <span className="text-sm font-medium text-zinc-500">Lap {laps.length - index}</span>
                <span className="font-mono font-medium">{formatTime(lap)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
