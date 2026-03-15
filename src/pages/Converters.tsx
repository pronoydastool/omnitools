import { useEffect } from 'react';
import Header from '../components/Header';
import CategoryCard from '../components/CategoryCard';
import { converters } from '../data/converters';
import { useTranslation } from 'react-i18next';

import { motion } from 'framer-motion';

export default function Converters() {
  const { t } = useTranslation();
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-full pb-24"
    >
      <Header title={t('unit_converters')} />
      <div className="p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {converters.map(c => (
            <CategoryCard key={c.id} to={`/converters/${c.id}`} name={c.name} iconName={c.icon} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
