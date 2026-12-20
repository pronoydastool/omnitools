import React, { useState } from 'react';
import { Info } from 'lucide-react';
import InfoModal from './InfoModal';
import { getInformationForItem } from '../data/toolInformation';
import { useSettings } from '../context/SettingsContext';

interface InfoButtonProps {
  id: string;
  type: 'tool' | 'converter' | 'finance';
  meta?: {
    name: string;
    category?: string;
    units?: { name: string; symbol: string; ratio?: number }[];
    baseUnit?: string;
  };
  className?: string;
}

export default function InfoButton({ id, type, meta, className = '' }: InfoButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { playSound, triggerHaptic } = useSettings();

  const handleOpen = () => {
    playSound('tap');
    triggerHaptic(25);
    setIsOpen(true);
  };

  const info = getInformationForItem(id, type, meta);

  return (
    <>
      <button
        id="tour-info-btn"
        onClick={handleOpen}
        className={`w-8.5 h-8.5 rounded-full flex items-center justify-center text-zinc-600 dark:text-zinc-300 bg-slate-100 hover:bg-slate-200/80 dark:bg-zinc-800 dark:hover:bg-zinc-700/80 transition-all active:scale-90 border border-slate-200/60 dark:border-zinc-700/60 shadow-2xs group ${className}`}
        aria-label={`Information & formulas for ${info.title}`}
        title="Tool Information & Formulas (ⓘ)"
      >
        <Info 
          size={16} 
          className="text-zinc-600 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors" 
          strokeWidth={2.2} 
        />
      </button>

      <InfoModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        info={info} 
      />
    </>
  );
}
