import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

interface CategoryCardProps {
  key?: string | number;
  to: string;
  name: string;
  iconName: string;
}

export default function CategoryCard({ to, name, iconName }: CategoryCardProps) {
  // @ts-ignore
  const Icon = Icons[iconName] || Icons.HelpCircle;

  return (
    <Link
      to={to}
      className="flex flex-col items-center justify-center p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-md hover:border-indigo-100 dark:hover:border-indigo-900/50 transition-all active:scale-95"
    >
      <div className="w-12 h-12 flex items-center justify-center bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-xl mb-3">
        <Icon size={24} strokeWidth={1.5} />
      </div>
      <span className="text-xs font-medium text-center text-zinc-700 dark:text-zinc-300 line-clamp-2">
        {name}
      </span>
    </Link>
  );
}
