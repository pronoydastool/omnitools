import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import { converters } from '../data/converters';
import { tools } from '../data/tools';
import { finance } from '../data/finance';
import { useTranslation } from 'react-i18next';

import { motion } from 'framer-motion';

export default function Home() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');

  const allItems = [
    ...converters.map(c => ({ ...c, type: 'converter', to: `/converters/${c.id}` })),
    ...tools.map(t => ({ ...t, type: 'tool', to: `/tools/${t.id}` })),
    ...finance.map(f => ({ ...f, type: 'finance', to: `/finance/${f.id}` })),
  ];

  const filteredItems = searchQuery
    ? allItems.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="min-h-full bg-zinc-50 dark:bg-zinc-950 px-4 pt-12 pb-24"
    >
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-2">
          {t('app_name')}
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400">{t('description')}</p>
      </div>

      <div className="relative mb-8">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-zinc-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-11 pr-4 py-4 bg-white dark:bg-zinc-900 border-0 rounded-2xl text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:ring-2 focus:ring-indigo-500 shadow-sm transition-shadow"
          placeholder={t('search_placeholder')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {searchQuery ? (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold px-1">{t('search_results')}</h2>
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filteredItems.map(item => (
                <CategoryCard key={item.id} to={item.to} name={item.name} iconName={item.icon} />
              ))}
            </div>
          ) : (
            <p className="text-zinc-500 px-1">{t('no_results')} "{searchQuery}"</p>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          <section>
            <div className="flex justify-between items-center mb-4 px-1">
              <h2 className="text-lg font-semibold">{t('unit_converters')}</h2>
              <Link to="/converters" className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{t('see_all')}</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {converters.slice(0, 4).map(c => (
                <CategoryCard key={c.id} to={`/converters/${c.id}`} name={c.name} iconName={c.icon} />
              ))}
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-4 px-1">
              <h2 className="text-lg font-semibold">{t('tools')}</h2>
              <Link to="/tools" className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{t('see_all')}</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {tools.slice(0, 4).map(t => (
                <CategoryCard key={t.id} to={`/tools/${t.id}`} name={t.name} iconName={t.icon} />
              ))}
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-4 px-1">
              <h2 className="text-lg font-semibold">{t('finance')}</h2>
              <Link to="/finance" className="text-sm font-medium text-indigo-600 dark:text-indigo-400">{t('see_all')}</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {finance.slice(0, 4).map(f => (
                <CategoryCard key={f.id} to={`/finance/${f.id}`} name={f.name} iconName={f.icon} />
              ))}
            </div>
          </section>
        </div>
      )}
    </motion.div>
  );
}
