import { useEffect } from 'react';
import Header from '../components/Header';
import CategoryCard from '../components/CategoryCard';
import { finance } from '../data/finance';
import { useTranslation } from 'react-i18next';

import { motion } from 'framer-motion';

export default function Finance() {
  const { t } = useTranslation();
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-full pb-24"
    >
      <Header title={t('finance')} />
      <div className="p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {finance.map(f => (
            <CategoryCard key={f.id} to={`/finance/${f.id}`} name={f.name} iconName={f.icon} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
