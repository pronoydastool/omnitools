import { useState, useEffect, useRef } from 'react';
import { useSettings } from '../../context/SettingsContext';

export default function Metronome() {
  const { sounds } = useSettings();
  const [bpm, setBpm] = useState(120);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beat, setBeat] = useState(0);
  const audioContext = useRef<AudioContext | null>(null);
  const timerId = useRef<number | null>(null);

  const playClick = () => {
    if (!sounds) {
      setBeat((prev) => (prev + 1) % 4);
      return;
    }

    if (!audioContext.current) {
      audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    const osc = audioContext.current.createOscillator();
    const envelope = audioContext.current.createGain();

    osc.frequency.value = beat === 0 ? 1000 : 800;
    envelope.gain.value = 1;
    envelope.gain.exponentialRampToValueAtTime(0.001, audioContext.current.currentTime + 0.1);

    osc.connect(envelope);
    envelope.connect(audioContext.current.destination);

    osc.start(audioContext.current.currentTime);
    osc.stop(audioContext.current.currentTime + 0.1);
    
    setBeat((prev) => (prev + 1) % 4);
  };

  useEffect(() => {
    if (isPlaying) {
      const interval = (60 / bpm) * 1000;
      timerId.current = window.setInterval(playClick, interval);
    } else {
      if (timerId.current) clearInterval(timerId.current);
      setBeat(0);
    }
    return () => {
      if (timerId.current) clearInterval(timerId.current);
    };
  }, [isPlaying, bpm, beat]);

  return (
    <div className="space-y-8 py-8">
      <div className="flex justify-center items-center gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`w-4 h-4 rounded-full transition-all duration-100 ${
              isPlaying && (beat === (i + 1) % 4)
                ? 'bg-indigo-600 scale-150 shadow-lg shadow-indigo-200'
                : 'bg-zinc-200 dark:bg-zinc-800'
            }`}
          />
        ))}
      </div>

      <div className="text-center">
        <div className="text-7xl font-black text-zinc-900 dark:text-zinc-50 mb-2">{bpm}</div>
        <div className="text-sm text-zinc-500 uppercase tracking-widest">Beats Per Minute</div>
      </div>

      <div className="px-4">
        <input
          type="range"
          min="40"
          max="240"
          value={bpm}
          onChange={(e) => setBpm(Number(e.target.value))}
          className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <div className="flex justify-between text-xs text-zinc-400 mt-2 font-mono">
          <span>40 BPM</span>
          <span>240 BPM</span>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
            isPlaying 
              ? 'bg-red-500 text-white shadow-xl shadow-red-200' 
              : 'bg-indigo-600 text-white shadow-xl shadow-indigo-200'
          }`}
        >
          {isPlaying ? (
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg className="w-10 h-10 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>
      </div>
    </div>
  );
}
