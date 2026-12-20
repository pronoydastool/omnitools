import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import i18n from '../i18n/i18n';
import { soundManager } from '../utils/audio';

export type Theme = 'light' | 'dark' | 'system';
export type UnitSystem = 'metric' | 'imperial';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'hi' | 'bn';

interface SettingsContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  units: UnitSystem;
  setUnits: (units: UnitSystem) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  notifications: boolean;
  setNotifications: (enabled: boolean) => void;
  sounds: boolean;
  setSounds: (enabled: boolean) => void;
  haptics: boolean;
  setHaptics: (enabled: boolean) => void;
  playSound: (type?: 'click' | 'tap' | 'success') => void;
  triggerHaptic: (pattern?: number | number[]) => void;
  requestNotificationPermission: () => Promise<boolean>;
  sendTestNotification: () => void;
  exportData: () => string;
  importData: (jsonStr: string) => boolean;
  clearFavorites: () => void;
  clearAllData: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);
  const [theme, setThemeState] = useState<Theme>(
    (localStorage.getItem('theme') as Theme) || 'system'
  );
  const [units, setUnitsState] = useState<UnitSystem>(
    (localStorage.getItem('units') as UnitSystem) || 'metric'
  );
  const [language, setLanguageState] = useState<Language>(
    (localStorage.getItem('language') as Language) || (i18n.language?.split('-')[0] as Language) || 'en'
  );

  const [notifications, setNotificationsState] = useState(
    localStorage.getItem('notifications') === 'true'
  );
  const [sounds, setSoundsState] = useState(
    localStorage.getItem('sounds') !== 'false'
  );
  const [haptics, setHapticsState] = useState(
    localStorage.getItem('haptics') !== 'false'
  );

  const playSound = useCallback((type: 'click' | 'tap' | 'success' = 'click') => {
    if (!sounds) return;
    if (type === 'click') soundManager.playClick();
    else if (type === 'tap') soundManager.playTap();
    else if (type === 'success') soundManager.playSuccess();
  }, [sounds]);

  const triggerHaptic = useCallback((pattern: number | number[] = 30) => {
    if (!haptics || typeof window === 'undefined' || !window.navigator?.vibrate) return;
    try {
      window.navigator.vibrate(pattern);
    } catch {
      // Ignore vibration errors
    }
  }, [haptics]);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    playSound('click');
    triggerHaptic();
  };

  const setUnits = (u: UnitSystem) => {
    setUnitsState(u);
    playSound('click');
    triggerHaptic();
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
    playSound('success');
    triggerHaptic();
  };

  const setNotifications = async (enabled: boolean) => {
    if (enabled && typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission !== 'granted') {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
          setNotificationsState(false);
          localStorage.setItem('notifications', 'false');
          return;
        }
      }
    }
    setNotificationsState(enabled);
    localStorage.setItem('notifications', String(enabled));
    playSound('click');
    triggerHaptic();
  };

  const setSounds = (enabled: boolean) => {
    setSoundsState(enabled);
    localStorage.setItem('sounds', String(enabled));
    if (enabled) soundManager.playSuccess();
    triggerHaptic();
  };

  const setHaptics = (enabled: boolean) => {
    setHapticsState(enabled);
    localStorage.setItem('haptics', String(enabled));
    playSound('click');
    if (enabled && typeof window !== 'undefined' && window.navigator?.vibrate) {
      window.navigator.vibrate([40, 30, 40]);
    }
  };

  const requestNotificationPermission = async (): Promise<boolean> => {
    if (typeof window === 'undefined' || !('Notification' in window)) return false;
    try {
      const res = await Notification.requestPermission();
      return res === 'granted';
    } catch {
      return false;
    }
  };

  const sendTestNotification = () => {
    playSound('success');
    triggerHaptic([40, 50, 40]);
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      new Notification('Toolixa Pro', {
        body: '✨ Notifications are successfully enabled for calculators & alerts!',
        icon: '/favicon.ico'
      });
    }
  };

  const exportData = (): string => {
    playSound('success');
    triggerHaptic();
    const data: Record<string, string | null> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        data[key] = localStorage.getItem(key);
      }
    }
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `toolixa_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    return jsonStr;
  };

  const importData = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (typeof parsed !== 'object' || parsed === null) return false;
      Object.keys(parsed).forEach(k => {
        if (typeof parsed[k] === 'string') {
          localStorage.setItem(k, parsed[k]);
        }
      });
      playSound('success');
      triggerHaptic([50, 30, 50]);
      setTimeout(() => {
        window.location.reload();
      }, 500);
      return true;
    } catch {
      return false;
    }
  };

  const clearFavorites = () => {
    localStorage.removeItem('omnitools_favorites');
    playSound('click');
    triggerHaptic();
  };

  const clearAllData = () => {
    localStorage.clear();
    playSound('click');
    window.location.reload();
  };

  useEffect(() => {
    i18n.changeLanguage(language);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    const applyTheme = (t: Theme) => {
      if (t === 'dark' || (t === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    applyTheme(theme);
    localStorage.setItem('theme', theme);

    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => applyTheme('system');
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('units', units);
  }, [units]);

  return (
    <SettingsContext.Provider value={{
      theme, setTheme,
      units, setUnits,
      language, setLanguage,
      notifications, setNotifications,
      sounds, setSounds,
      haptics, setHaptics,
      playSound, triggerHaptic,
      requestNotificationPermission,
      sendTestNotification,
      exportData, importData,
      clearFavorites,
      clearAllData,
      toastMessage,
      showToast
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
