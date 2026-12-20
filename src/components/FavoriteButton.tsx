import React from 'react';
import { Star } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';
import { useTranslation } from 'react-i18next';

interface FavoriteButtonProps {
  id: string;
}

export default function FavoriteButton({ id }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { t } = useTranslation();
  const active = isFavorite(id);

  return (
    <button
      id="tour-fav-btn"
      onClick={() => toggleFavorite(id)}
      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
        active 
          ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' 
          : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
      }`}
      aria-label={active ? t('remove_favorite', 'Favorite') : t('add_favorite', 'Add to Favorites')}
    >
      <Star size={16} className={active ? 'fill-current' : ''} />
      <span>{active ? t('favorite', 'Favorite') : t('add_to_favorites', 'Add to Favorites')}</span>
    </button>
  );
}
