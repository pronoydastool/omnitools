import { useState, useEffect } from 'react';
import { auth, db, doc, getDoc, updateDoc } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('omnitools_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync with Firestore when auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userRef = doc(db, 'users', user.uid);
          const snap = await getDoc(userRef);
          if (snap.exists()) {
            const data = snap.data();
            if (Array.isArray(data.favorites)) {
              // Merge local and cloud favorites
              setFavorites((current) => {
                const combined = Array.from(new Set([...current, ...data.favorites]));
                localStorage.setItem('omnitools_favorites', JSON.stringify(combined));
                return combined;
              });
            }
          }
        } catch (e) {
          console.warn('Could not load user favorites from cloud:', e);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const isFav = prev.includes(id);
      const newFavs = isFav ? prev.filter(f => f !== id) : [...prev, id];
      localStorage.setItem('omnitools_favorites', JSON.stringify(newFavs));

      // Sync with Firestore in background if logged in
      const currentUser = auth.currentUser;
      if (currentUser) {
        const userRef = doc(db, 'users', currentUser.uid);
        updateDoc(userRef, { favorites: newFavs }).catch(() => {
          // ignore transient offline error
        });
      }

      return newFavs;
    });
  };

  const isFavorite = (id: string) => favorites.includes(id);

  return { favorites, toggleFavorite, isFavorite };
}
