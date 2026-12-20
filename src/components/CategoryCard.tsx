import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

interface CategoryCardProps {
  key?: string | number;
  to: string;
  name: string;
  iconName: string;
  subtitle?: string;
  badge?: string;
}

const THEMES = [
  { bg: 'bg-emerald-50 dark:bg-emerald-950/40', text: 'text-emerald-600 dark:text-emerald-400', border: 'border-emerald-100/60 dark:border-emerald-900/30' },
  { bg: 'bg-blue-50 dark:bg-blue-950/40', text: 'text-blue-600 dark:text-blue-400', border: 'border-blue-100/60 dark:border-blue-900/30' },
  { bg: 'bg-amber-50 dark:bg-amber-950/40', text: 'text-amber-600 dark:text-amber-400', border: 'border-amber-100/60 dark:border-amber-900/30' },
  { bg: 'bg-violet-50 dark:bg-violet-950/40', text: 'text-violet-600 dark:text-violet-400', border: 'border-violet-100/60 dark:border-violet-900/30' },
  { bg: 'bg-rose-50 dark:bg-rose-950/40', text: 'text-rose-600 dark:text-rose-400', border: 'border-rose-100/60 dark:border-rose-900/30' },
  { bg: 'bg-cyan-50 dark:bg-cyan-950/40', text: 'text-cyan-600 dark:text-cyan-400', border: 'border-cyan-100/60 dark:border-cyan-900/30' },
  { bg: 'bg-teal-50 dark:bg-teal-950/40', text: 'text-teal-600 dark:text-teal-400', border: 'border-teal-100/60 dark:border-teal-900/30' },
  { bg: 'bg-indigo-50 dark:bg-indigo-950/40', text: 'text-indigo-600 dark:text-indigo-400', border: 'border-indigo-100/60 dark:border-indigo-900/30' },
];

const themeCache = new Map<string, typeof THEMES[0]>();
const iconCache = new Map<string, React.ComponentType<any>>();

// Generate consistent subtle pastel themes for icons based on tool name (cached)
const getIconTheme = (name: string) => {
  if (themeCache.has(name)) return themeCache.get(name)!;

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % THEMES.length;
  const theme = THEMES[index];
  themeCache.set(name, theme);
  return theme;
};

const getIconComponent = (iconName: string): React.ComponentType<any> => {
  if (iconCache.has(iconName)) return iconCache.get(iconName)!;
  // @ts-ignore
  const Icon = Icons[iconName] || Icons.Wrench || Icons.HelpCircle;
  iconCache.set(iconName, Icon);
  return Icon;
};

function CategoryCardComponent({ to, name, iconName, subtitle, badge }: CategoryCardProps) {
  const { playSound, triggerHaptic } = useSettings();
  const Icon = getIconComponent(iconName);
  const theme = getIconTheme(name);

  const handleClick = () => {
    playSound('tap');
    triggerHaptic(15);
  };

  return (
    <Link
      to={to}
      onClick={handleClick}
      className="group relative flex flex-col items-center justify-center p-4 bg-white dark:bg-zinc-900/90 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-slate-100/90 dark:border-zinc-800/80 hover:shadow-md hover:border-emerald-200 dark:hover:border-emerald-800/50 hover:-translate-y-0.5 transition-all duration-150 active:scale-[0.97]"
    >
      {badge && (
        <span className="absolute top-2 right-2 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-full">
          {badge}
        </span>
      )}
      
      <div className={`w-13 h-13 flex items-center justify-center rounded-2xl ${theme.bg} ${theme.text} ${theme.border} border shadow-xs group-hover:scale-105 transition-transform duration-150`}>
        <Icon size={24} strokeWidth={1.8} />
      </div>

      <span className="text-[13px] font-semibold text-center text-zinc-800 dark:text-zinc-100 mt-2.5 line-clamp-2 leading-tight px-1">
        {name}
      </span>

      {subtitle && (
        <span className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5 text-center">
          {subtitle}
        </span>
      )}
    </Link>
  );
}

const CategoryCard = memo(CategoryCardComponent);
export default CategoryCard;

