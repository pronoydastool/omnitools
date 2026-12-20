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
    <nav id="tour-bottom-nav" className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-lg border-t border-slate-100 dark:border-zinc-800/80 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] pb-safe">
      <div className="max-w-md mx-auto flex justify-around items-center h-16 px-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                'relative flex flex-col items-center justify-center w-14 h-full py-1 transition-all duration-200 active:scale-90',
                isActive
                  ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                  : 'text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'
              )
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon size={21} strokeWidth={isActive ? 2.4 : 1.8} />
                </div>
                <span className="text-[10px] font-medium tracking-tight mt-0.5 truncate max-w-[56px] text-center">
                  {label}
                </span>
                {isActive && (
                  <div className="w-1.5 h-1.5 bg-emerald-600 dark:bg-emerald-400 rounded-full mt-0.5" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
