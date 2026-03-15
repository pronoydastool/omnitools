import { NavLink } from 'react-router-dom';
import { Home, ArrowLeftRight, Wrench, DollarSign, Settings } from 'lucide-react';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';

export default function BottomNav() {
  const { t } = useTranslation();
  const navItems = [
    { to: '/', icon: Home, label: t('home') },
    { to: '/converters', icon: ArrowLeftRight, label: t('unit_converters') },
    { to: '/tools', icon: Wrench, label: t('tools') },
    { to: '/finance', icon: DollarSign, label: t('finance') },
    { to: '/settings', icon: Settings, label: t('settings') },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors',
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              )
            }
          >
            <Icon size={20} />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
