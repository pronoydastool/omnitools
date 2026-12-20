import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightElement?: React.ReactNode;
}

export default function Header({ title, subtitle, showBack = false, rightElement }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header id="tour-tool-header" className="sticky top-0 z-20 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-slate-100 dark:border-zinc-800/80 px-4 h-15 flex items-center justify-between shadow-[0_1px_10px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-2.5 min-w-0">
        {showBack && (
          <button
            id="tour-tool-back-btn"
            onClick={() => navigate(-1)}
            className="p-2 -ml-1.5 rounded-full text-zinc-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors active:scale-95"
            aria-label="Go back"
          >
            <ArrowLeft size={20} strokeWidth={2.2} />
          </button>
        )}
        <div className="truncate">
          <h1 className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-50 truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-normal truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {rightElement && <div className="flex-shrink-0 ml-2">{rightElement}</div>}
    </header>
  );
}
