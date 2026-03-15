import React, { createContext, useContext, useState, useEffect } from 'react';
import i18n from '../i18n/i18n';

type Theme = 'light' | 'dark' | 'system';
type UnitSystem = 'metric' | 'imperial';
type Language = 'en' | 'es' | 'fr' | 'de' | 'hi' | 'bn';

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
  clearAllData: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(
    (localStorage.getItem('theme') as Theme) || 'system'
  );
  const [units, setUnits] = useState<UnitSystem>(
    (localStorage.getItem('units') as UnitSystem) || 'metric'
  );
  const [language, setLanguageState] = useState<Language>(
    (localStorage.getItem('language') as Language) || (i18n.language?.split('-')[0] as Language) || 'en'
  );

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const [notifications, setNotifications] = useState(
    localStorage.getItem('notifications') !== 'false'
  );
  const [sounds, setSounds] = useState(
    localStorage.getItem('sounds') !== 'false'
  );
  const [haptics, setHaptics] = useState(
    localStorage.getItem('haptics') !== 'false'
  );

  useEffect(() => {
    // Sync i18n with initial state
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

  useEffect(() => {
    localStorage.setItem('notifications', String(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sounds', String(sounds));
  }, [sounds]);

  useEffect(() => {
    localStorage.setItem('haptics', String(haptics));
  }, [haptics]);

  const clearAllData = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <SettingsContext.Provider value={{
      theme, setTheme,
      units, setUnits,
      language, setLanguage,
      notifications, setNotifications,
      sounds, setSounds,
      haptics, setHaptics,
      clearAllData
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
