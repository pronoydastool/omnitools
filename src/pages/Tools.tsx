import { useState, useMemo } from 'react';
import Header from '../components/Header';
import CategoryCard from '../components/CategoryCard';
import { tools } from '../data/tools';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { Search, X } from 'lucide-react';

export default function Tools() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('All');

  const groupOrder = [
    'Mathematics',
    'Number & Data',
    'QR & Barcode',
    'Text Tools',
    'Health & Fitness',
    'Date & Time',
    'Measurement & Orientation',
    'Electronics & Electrical',
    'Scientific Reference',
    'Conversion / Utility',
    'Time & Calendar',
    'Health & Lifestyle',
    'Safety & Detection',
    'Notes & Productivity',
  ];

  // Filter tools by search query and selected group
  const filteredTools = useMemo(() => {
    return tools.filter(tool => {
      const matchesSearch = !search || 
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        (tool.group && tool.group.toLowerCase().includes(search.toLowerCase()));
      
      const matchesGroup = selectedGroup === 'All' || tool.group === selectedGroup;
      
      return matchesSearch && matchesGroup;
    });
  }, [search, selectedGroup]);

  // Group filtered tools
  const groupedTools = useMemo(() => {
    return filteredTools.reduce((acc, tool) => {
      const group = tool.group || 'Other Tools';
      if (!acc[group]) {
        acc[group] = [];
      }
      acc[group].push(tool);
      return acc;
    }, {} as Record<string, typeof tools>);
  }, [filteredTools]);

  const allGroups = useMemo(() => {
    const set = new Set<string>();
    tools.forEach(t => { if (t.group) set.add(t.group); });
    return ['All', ...Array.from(set)];
  }, []);

  const sortedGroups = Object.keys(groupedTools).sort((a, b) => {
    const indexA = groupOrder.indexOf(a);
    const indexB = groupOrder.indexOf(b);
    if (indexA === -1 && indexB === -1) return a.localeCompare(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  return (
    <div className="min-h-full pb-24 bg-slate-50/70 dark:bg-[#090D14]">
      <SEO 
        title={t('tools', 'Tools')} 
        description="Explore a wide range of utility tools including mathematics, number tools, QR generators, health calculators, and more on Toolixa."
        canonical="/tools"
      />
      <Header title={t('tools', 'Tools')} subtitle={`${tools.length} Smart Utilities`} />

      <div className="p-4 md:p-8 max-w-lg md:max-w-4xl lg:max-w-5xl mx-auto space-y-4 md:space-y-6">
        {/* Search bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
            <Search size={17} />
          </div>
          <input
            type="text"
            className="block w-full pl-9 pr-9 py-2.5 bg-white dark:bg-zinc-900/90 border border-slate-100 dark:border-zinc-800/80 rounded-xl text-sm font-medium text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 shadow-xs transition-all"
            placeholder={t('search_tools', 'Search tools...')}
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

        {/* Filter Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4">
          {allGroups.map(group => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedGroup === group
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-slate-100 dark:border-zinc-800 hover:bg-slate-50'
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Tool Sections */}
        {sortedGroups.length > 0 ? (
          <div className="space-y-6 pt-2">
            {sortedGroups.map(group => (
              <section key={group}>
                <div className="flex items-center gap-2 mb-3 px-1">
                  <div className="w-1.5 h-3.5 bg-emerald-500 rounded-full" />
                  <h2 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
                    {group}
                  </h2>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">
                    ({groupedTools[group].length})
                  </span>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                  {groupedTools[group].map(t => (
                    <CategoryCard key={t.id} to={`/tools/${t.id}`} name={t.name} iconName={t.icon} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800">
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              No tools matching "{search}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
