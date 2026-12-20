import { useState, useMemo } from 'react';
import Header from '../components/Header';
import CategoryCard from '../components/CategoryCard';
import { finance } from '../data/finance';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { Search, X } from 'lucide-react';

export default function Finance() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');

  const filteredFinance = useMemo(() => {
    if (!search) return finance;
    return finance.filter(f => 
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.id.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="min-h-full pb-24 bg-slate-50/70 dark:bg-[#090D14]">
      <SEO 
        title={t('finance', 'Finance & Business')} 
        description="Calculate ROI, EMI, Salary, Net Worth, Savings, Discounts, Tips and other financial metrics accurately with Toolixa Finance calculators."
        canonical="/finance"
      />
      <Header title={t('finance', 'Finance & Business')} subtitle={`${finance.length} Financial Calculators`} />

      <div className="p-4 md:p-8 max-w-lg md:max-w-4xl lg:max-w-5xl mx-auto space-y-4 md:space-y-6">
        {/* Search bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
            <Search size={17} />
          </div>
          <input
            type="text"
            className="block w-full pl-9 pr-9 py-2.5 bg-white dark:bg-zinc-900/90 border border-slate-100 dark:border-zinc-800/80 rounded-xl text-sm font-medium text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 shadow-xs transition-all"
            placeholder={t('search_finance', 'Search finance (loan, interest, profit, tax...)...')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Finance Grid (3-column mobile) */}
        {filteredFinance.length > 0 ? (
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4 pt-1">
            {filteredFinance.map(f => (
              <CategoryCard key={f.id} to={`/finance/${f.id}`} name={f.name} iconName={f.icon} />
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              No financial tools found for "{search}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
