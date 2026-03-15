import Header from '../components/Header';
import { Moon, Sun, Globe, Bell, CircleHelp, Info, Trash2, Monitor, Ruler, Volume2, Smartphone } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { useTranslation } from 'react-i18next';

import { motion } from 'framer-motion';

export default function Settings() {
  const { t } = useTranslation();
  const { 
    theme, setTheme, 
    units, setUnits, 
    language, setLanguage,
    notifications, setNotifications,
    sounds, setSounds,
    haptics, setHaptics,
    clearAllData 
  } = useSettings();

  const handleClearData = () => {
    if (window.confirm(t('clear_data_confirm') || 'Are you sure you want to clear all app data? This will reset your preferences.')) {
      clearAllData();
    }
  };

  const languages = [
    { id: 'en', label: 'English' },
    { id: 'es', label: 'Español' },
    { id: 'fr', label: 'Français' },
    { id: 'de', label: 'Deutsch' },
    { id: 'hi', label: 'हिन्दी' },
    { id: 'bn', label: 'বাংলা' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-full pb-24 bg-zinc-50 dark:bg-zinc-950"
    >
      <Header title={t('settings')} />
      <div className="p-4 max-w-2xl mx-auto space-y-6">
        
        <section>
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 px-2">{t('theme')}</h3>
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800 overflow-hidden">
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400">
                  <Sun size={18} />
                </div>
                <span className="font-medium">{t('theme')}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'light', label: t('light'), icon: Sun },
                  { id: 'dark', label: t('dark'), icon: Moon },
                  { id: 'system', label: t('system'), icon: Monitor },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setTheme(mode.id as any)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                      theme === mode.id 
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' 
                        : 'border-transparent bg-zinc-50 dark:bg-zinc-800 text-zinc-500'
                    }`}
                  >
                    <mode.icon size={20} className="mb-1" />
                    <span className="text-xs font-medium">{mode.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 px-2">{t('preferences')}</h3>
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800 overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400">
                  <Ruler size={18} />
                </div>
                <span className="font-medium">{t('units')}</span>
              </div>
              <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
                <button
                  onClick={() => setUnits('metric')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    units === 'metric' ? 'bg-white dark:bg-zinc-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-zinc-500'
                  }`}
                >
                  {t('metric')}
                </button>
                <button
                  onClick={() => setUnits('imperial')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    units === 'imperial' ? 'bg-white dark:bg-zinc-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-zinc-500'
                  }`}
                >
                  {t('imperial')}
                </button>
              </div>
            </div>
            
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400">
                  <Globe size={18} />
                </div>
                <span className="font-medium">{t('language')}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => setLanguage(lang.id as any)}
                    className={`px-3 py-2 rounded-xl border transition-all text-sm font-medium ${
                      language === lang.id 
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' 
                        : 'border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 text-zinc-500'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400">
                  <Bell size={18} />
                </div>
                <span className="font-medium">{t('notifications')}</span>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-11 h-6 rounded-full relative transition-colors ${notifications ? 'bg-indigo-600' : 'bg-zinc-200 dark:bg-zinc-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifications ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400">
                  <Volume2 size={18} />
                </div>
                <span className="font-medium">{t('sounds')}</span>
              </div>
              <button 
                onClick={() => setSounds(!sounds)}
                className={`w-11 h-6 rounded-full relative transition-colors ${sounds ? 'bg-indigo-600' : 'bg-zinc-200 dark:bg-zinc-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${sounds ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400">
                  <Smartphone size={18} />
                </div>
                <span className="font-medium">{t('haptics')}</span>
              </div>
              <button 
                onClick={() => setHaptics(!haptics)}
                className={`w-11 h-6 rounded-full relative transition-colors ${haptics ? 'bg-indigo-600' : 'bg-zinc-200 dark:bg-zinc-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${haptics ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 px-2">{t('data_management')}</h3>
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800 overflow-hidden">
            <button 
              onClick={handleClearData}
              className="w-full flex items-center space-x-3 p-4 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/10 transition-colors"
            >
              <div className="p-2 bg-rose-100 dark:bg-rose-900/20 rounded-lg">
                <Trash2 size={18} />
              </div>
              <span className="font-medium">{t('clear_data')}</span>
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 px-2">{t('about')}</h3>
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800 overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-zinc-100 dark:border-zinc-800 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400">
                  <CircleHelp size={18} />
                </div>
                <span className="font-medium">{t('help_support')}</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-zinc-600 dark:text-zinc-400">
                  <Info size={18} />
                </div>
                <span className="font-medium">{t('about')}</span>
              </div>
              <span className="text-sm text-zinc-500">v1.0.0</span>
            </div>
          </div>
        </section>

        <div className="text-center pt-4">
          <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-medium">
            Made with ❤️ for productivity
          </p>
        </div>

      </div>
    </motion.div>
  );
}
