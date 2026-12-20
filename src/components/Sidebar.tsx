import { NavLink } from 'react-router-dom';
import { Home, ArrowLeftRight, Wrench, DollarSign, Settings } from 'lucide-react';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';

export default function Sidebar() {
  const { t } = useTranslation();
  const navItems = [
    { to: '/', icon: Home, label: t('home') },
    { to: '/converters', icon: ArrowLeftRight, label: t('unit_converters') },
    { to: '/tools', icon: Wrench, label: t('tools') },
    { to: '/finance', icon: DollarSign, label: t('finance') },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-white/95 dark:bg-[#0f141f] border-r border-slate-100 dark:border-zinc-800/80 h-screen sticky top-0 overflow-y-auto z-30">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-sm flex items-center justify-center text-white">
            <span className="bg-white dark:bg-[#0f141f] w-full h-full rounded-[10px] flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-extrabold text-lg">
              T
            </span>
          </div>
          <span className="font-bold text-lg text-zinc-900 dark:text-zinc-50 tracking-tight">
            Toolixa
          </span>
        </div>

        <nav className="space-y-1.5">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 font-medium text-sm',
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-semibold'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-slate-50 dark:hover:bg-zinc-800/50'
                )
              }
            >
              <Icon size={20} strokeWidth={2} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            clsx(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 font-medium text-sm',
              isActive
                ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-semibold'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-slate-50 dark:hover:bg-zinc-800/50'
            )
          }
        >
          <Settings size={20} strokeWidth={2} />
          {t('settings')}
        </NavLink>
      </div>
    </aside>
  );
}
