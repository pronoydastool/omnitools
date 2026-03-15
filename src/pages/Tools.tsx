import { useEffect } from 'react';
import Header from '../components/Header';
import CategoryCard from '../components/CategoryCard';
import { tools } from '../data/tools';
import { useTranslation } from 'react-i18next';

import { motion } from 'framer-motion';

export default function Tools() {
  const { t } = useTranslation();
  // Group tools by their group property
  const groupedTools = tools.reduce((acc, tool) => {
    const group = tool.group || 'Other Tools';
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(tool);
    return acc;
  }, {} as Record<string, typeof tools>);

  // Define the order of groups based on the requested list
  const groupOrder = [
    'Measurement & Orientation',
    'Electronics & Electrical',
    'Scientific Reference',
    'Conversion / Utility',
    'Time & Calendar',
    'Health & Lifestyle',
    'Safety & Detection',
    'Notes & Productivity',
    'Other Tools'
  ];

  // Sort groups based on the defined order
  const sortedGroups = Object.keys(groupedTools).sort((a, b) => {
    const indexA = groupOrder.indexOf(a);
    const indexB = groupOrder.indexOf(b);
    if (indexA === -1 && indexB === -1) return a.localeCompare(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;
    return indexA - indexB;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-full pb-24"
    >
      <Header title={t('tools')} />
      <div className="p-4 space-y-8">
        {sortedGroups.map(group => (
          <section key={group}>
            <h2 className="text-lg font-semibold mb-4 px-1 text-zinc-900 dark:text-zinc-100">
              {t(group.toLowerCase().replace(/ & /g, '_').replace(/ \/ /g, '_').replace(/ /g, '_')) || group}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {groupedTools[group].map(t => (
                <CategoryCard key={t.id} to={`/tools/${t.id}`} name={t.name} iconName={t.icon} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </motion.div>
  );
}
