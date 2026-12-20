import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import { 
  Moon, Sun, Globe, Bell, CircleHelp, Info, Trash2, Monitor, Ruler, 
  Volume2, Smartphone, Download, Upload, RefreshCw, Check, Star, 
  Shield, Sparkles, X, ChevronRight, Copy, ExternalLink, HardDrive, FileJson,
  Wrench, User, LogIn, LogOut, UserPlus, Cloud, CheckCircle2
} from 'lucide-react';
import { useSettings, Theme, UnitSystem, Language } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { motion, AnimatePresence } from 'framer-motion';

export default function Settings() {
  const { t } = useTranslation();
  const { user, profile, signOutUser } = useAuth();
  const { 
    theme, setTheme, 
    units, setUnits, 
    language, setLanguage,
    notifications, setNotifications,
    sounds, setSounds,
    haptics, setHaptics,
    playSound, triggerHaptic,
    sendTestNotification,
    exportData, importData,
    clearFavorites,
    clearAllData 
  } = useSettings();

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  // Modals state
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [storageInfo, setStorageInfo] = useState({ count: 0, sizeKb: '0.0', favoritesCount: 0 });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Calculate local storage size and stats
  const refreshStorageStats = () => {
    try {
      let totalBytes = 0;
      let count = 0;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key) {
          count++;
          const val = localStorage.getItem(key) || '';
          totalBytes += (key.length + val.length) * 2; // approx 2 bytes per char
        }
      }
      const favs = JSON.parse(localStorage.getItem('omnitools_favorites') || '[]');
      setStorageInfo({
        count,
        sizeKb: (totalBytes / 1024).toFixed(1),
        favoritesCount: Array.isArray(favs) ? favs.length : 0
      });
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    refreshStorageStats();
  }, []);

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        const success = importData(content);
        if (success) {
          showToast('Settings & Data successfully restored!');
        } else {
          showToast('Invalid backup file format.');
        }
      }
    };
    reader.readAsText(file);
  };

  const handleExport = () => {
    exportData();
    showToast('Backup downloaded successfully!');
  };

  const handleClearFavs = () => {
    clearFavorites();
    refreshStorageStats();
    showToast('Favorites cleared.');
  };

  const languages: { id: Language; label: string; flag: string }[] = [
    { id: 'en', label: 'English', flag: '🇺🇸' },
    { id: 'es', label: 'Español', flag: '🇪🇸' },
    { id: 'fr', label: 'Français', flag: '🇫🇷' },
    { id: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { id: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
    { id: 'bn', label: 'বাংলা', flag: '🇧🇩' },
  ];

  return (
    <div className="min-h-full pb-28 bg-slate-50/70 dark:bg-[#090D14]">
      <SEO 
        title={t('settings', 'Settings')} 
        description="Configure your preferences, language, theme, sound, and manage data for Toolixa Pro."
        canonical="/settings"
      />
      <Header title={t('settings', 'Settings')} subtitle="Personalization & App Controls" showBack={false} />

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-18 left-1/2 -translate-x-1/2 z-50 bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
          >
            <Check size={14} className="text-emerald-200" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-4 md:p-8 max-w-lg md:max-w-3xl mx-auto space-y-6 md:space-y-8">

        {/* 0. Account & Sync Section */}
        <section>
          <div className="flex items-center gap-2 mb-2.5 px-1">
            <div className="w-1.5 h-3.5 bg-emerald-500 rounded-full" />
            <h2 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
              Account & Cloud Sync
            </h2>
          </div>

          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl shadow-xs border border-slate-100 dark:border-zinc-800/80 p-4">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5 min-w-0">
                  {profile?.photoURL || user.photoURL ? (
                    <img
                      src={profile?.photoURL || user.photoURL || ''}
                      alt="avatar"
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-2xl object-cover border border-emerald-500/30 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center font-black text-lg shrink-0">
                      {(profile?.displayName || user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate block">
                        {profile?.displayName || user.displayName || 'Signed In User'}
                      </span>
                      <span className="text-[9px] font-bold px-1.5 py-0.2 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full shrink-0">
                        Cloud Sync
                      </span>
                    </div>
                    <span className="text-xs text-zinc-400 truncate block">
                      {user.email || 'Toolixa Member'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 ml-2">
                  <Link
                    to="/profile"
                    className="px-3 py-1.5 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 text-zinc-700 dark:text-zinc-300 rounded-xl text-xs font-bold transition-colors"
                  >
                    Manage
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <User size={20} />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                        Guest Account
                      </h3>
                      <p className="text-[11px] text-zinc-400">
                        Sign in to sync bookmarks and preferences.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <Link
                    to="/login"
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-2xs transition-colors"
                  >
                    <LogIn size={14} />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/signup"
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 font-bold text-xs transition-colors"
                  >
                    <UserPlus size={14} />
                    <span>Create Account</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 1. Theme Selection */}
        <section>
          <div className="flex items-center gap-2 mb-2.5 px-1">
            <div className="w-1.5 h-3.5 bg-emerald-500 rounded-full" />
            <h2 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
              {t('theme', 'Appearance & Theme')}
            </h2>
          </div>
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl shadow-xs border border-slate-100 dark:border-zinc-800/80 p-3.5">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: 'light' as Theme, label: t('light', 'Light'), icon: Sun },
                { id: 'dark' as Theme, label: t('dark', 'Dark'), icon: Moon },
                { id: 'system' as Theme, label: t('system', 'System'), icon: Monitor },
              ].map((mode) => {
                const isActive = theme === mode.id;
                const Icon = mode.icon;
                return (
                  <button
                    key={mode.id}
                    onClick={() => {
                      setTheme(mode.id);
                      showToast(`Theme set to ${mode.label}`);
                    }}
                    className={`flex flex-col items-center justify-center p-3.5 rounded-xl border-2 transition-all active:scale-95 ${
                      isActive 
                        ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold shadow-xs' 
                        : 'border-transparent bg-slate-50 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Icon size={20} className={isActive ? 'text-emerald-600 dark:text-emerald-400 mb-1.5' : 'text-zinc-400 mb-1.5'} />
                    <span className="text-xs">{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Units & Localization */}
        <section>
          <div className="flex items-center gap-2 mb-2.5 px-1">
            <div className="w-1.5 h-3.5 bg-blue-500 rounded-full" />
            <h2 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
              {t('preferences', 'Units & Localization')}
            </h2>
          </div>
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl shadow-xs border border-slate-100 dark:border-zinc-800/80 overflow-hidden divide-y divide-slate-100 dark:divide-zinc-800/80">
            
            {/* Unit System */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Ruler size={18} />
                </div>
                <div>
                  <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 block">
                    {t('units', 'Measurement System')}
                  </span>
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                    {units === 'metric' ? 'Metric (m, kg, °C, km/h)' : 'Imperial (ft, lbs, °F, mph)'}
                  </span>
                </div>
              </div>
              
              <div className="flex bg-slate-100 dark:bg-zinc-800 p-1 rounded-xl">
                <button
                  onClick={() => {
                    setUnits('metric');
                    showToast('Metric system selected');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    units === 'metric' 
                      ? 'bg-white dark:bg-zinc-700 shadow-xs text-emerald-700 dark:text-emerald-300' 
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {t('metric', 'Metric')}
                </button>
                <button
                  onClick={() => {
                    setUnits('imperial');
                    showToast('Imperial system selected');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    units === 'imperial' 
                      ? 'bg-white dark:bg-zinc-700 shadow-xs text-emerald-700 dark:text-emerald-300' 
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {t('imperial', 'Imperial')}
                </button>
              </div>
            </div>
            
            {/* Language Grid */}
            <div className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Globe size={18} />
                </div>
                <div>
                  <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 block">
                    {t('language', 'Language')}
                  </span>
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                    Select your preferred interface language
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {languages.map((lang) => {
                  const isLangActive = language === lang.id;
                  return (
                    <button
                      key={lang.id}
                      onClick={() => {
                        setLanguage(lang.id);
                        showToast(`Language changed to ${lang.label}`);
                      }}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-semibold transition-all active:scale-95 ${
                        isLangActive 
                          ? 'border-emerald-600 dark:border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 shadow-2xs' 
                          : 'border-slate-100 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-800/40 text-zinc-600 dark:text-zinc-300 hover:bg-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <span>{lang.flag}</span>
                        <span className="truncate">{lang.label}</span>
                      </span>
                      {isLangActive && <Check size={14} className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive Feedback (Sounds, Haptics, Notifications) */}
        <section>
          <div className="flex items-center gap-2 mb-2.5 px-1">
            <div className="w-1.5 h-3.5 bg-violet-500 rounded-full" />
            <h2 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
              Feedback & Controls
            </h2>
          </div>
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl shadow-xs border border-slate-100 dark:border-zinc-800/80 overflow-hidden divide-y divide-slate-100 dark:divide-zinc-800/80">
            
            {/* Notifications */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Bell size={18} />
                </div>
                <div>
                  <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 block">
                    {t('notifications', 'Push Notifications')}
                  </span>
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                    Reminders, alerts & timer bells
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {notifications && (
                  <button
                    onClick={sendTestNotification}
                    className="px-2 py-1 text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 rounded-lg hover:bg-amber-200 transition-colors"
                  >
                    Test
                  </button>
                )}
                <button 
                  onClick={() => {
                    const newVal = !notifications;
                    setNotifications(newVal);
                    showToast(newVal ? 'Notifications enabled' : 'Notifications disabled');
                  }}
                  className={`w-11 h-6 rounded-full relative transition-colors focus:outline-none ${notifications ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-zinc-700'}`}
                  aria-label="Toggle notifications"
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-xs ${notifications ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </div>

            {/* Sound Effects */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                  <Volume2 size={18} />
                </div>
                <div>
                  <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 block">
                    {t('sounds', 'Sound Effects')}
                  </span>
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                    Interactive audio chimes for taps & calculations
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {sounds && (
                  <button
                    onClick={() => {
                      playSound('success');
                      showToast('Testing sound chime 🎵');
                    }}
                    className="px-2 py-1 text-[10px] font-bold bg-violet-100 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 rounded-lg hover:bg-violet-200 transition-colors"
                  >
                    Test
                  </button>
                )}
                <button 
                  onClick={() => {
                    const newVal = !sounds;
                    setSounds(newVal);
                    showToast(newVal ? 'Sound effects enabled' : 'Sound effects disabled');
                  }}
                  className={`w-11 h-6 rounded-full relative transition-colors focus:outline-none ${sounds ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-zinc-700'}`}
                  aria-label="Toggle sounds"
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-xs ${sounds ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </div>

            {/* Haptic Vibration */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Smartphone size={18} />
                </div>
                <div>
                  <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 block">
                    {t('haptics', 'Haptic Touch')}
                  </span>
                  <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
                    Vibration feedback on buttons and key presses
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {haptics && (
                  <button
                    onClick={() => {
                      triggerHaptic([40, 30, 40]);
                      showToast('Haptic pulse sent 📳');
                    }}
                    className="px-2 py-1 text-[10px] font-bold bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 rounded-lg hover:bg-teal-200 transition-colors"
                  >
                    Test
                  </button>
                )}
                <button 
                  onClick={() => {
                    const newVal = !haptics;
                    setHaptics(newVal);
                    showToast(newVal ? 'Haptics enabled' : 'Haptics disabled');
                  }}
                  className={`w-11 h-6 rounded-full relative transition-colors focus:outline-none ${haptics ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-zinc-700'}`}
                  aria-label="Toggle haptics"
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-xs ${haptics ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* 4. Data Backup & Storage Management */}
        <section>
          <div className="flex items-center gap-2 mb-2.5 px-1">
            <div className="w-1.5 h-3.5 bg-rose-500 rounded-full" />
            <h2 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
              {t('data_management', 'Storage & Backup')}
            </h2>
          </div>
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl shadow-xs border border-slate-100 dark:border-zinc-800/80 p-4 space-y-3.5">
            
            {/* Storage Usage Widget */}
            <div className="p-3 bg-slate-50 dark:bg-zinc-800/60 rounded-xl border border-slate-100 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <HardDrive size={18} className="text-zinc-500" />
                <div>
                  <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">
                    Local Storage Usage
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    {storageInfo.count} items stored • {storageInfo.favoritesCount} pinned favorites
                  </span>
                </div>
              </div>
              <span className="text-xs font-extrabold px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-md">
                {storageInfo.sizeKb} KB
              </span>
            </div>

            {/* Backup & Restore Buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={handleExport}
                className="flex items-center justify-center gap-2 p-2.5 bg-slate-50 dark:bg-zinc-800/80 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-xl border border-slate-200 dark:border-zinc-700 text-xs font-bold text-zinc-700 dark:text-zinc-200 transition-all active:scale-95"
              >
                <Download size={15} className="text-emerald-600 dark:text-emerald-400" />
                <span>Export Backup</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 p-2.5 bg-slate-50 dark:bg-zinc-800/80 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-xl border border-slate-200 dark:border-zinc-700 text-xs font-bold text-zinc-700 dark:text-zinc-200 transition-all active:scale-95"
              >
                <Upload size={15} className="text-blue-600 dark:text-blue-400" />
                <span>Restore Backup</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                className="hidden"
                onChange={handleImportFile}
              />
            </div>

            {/* Clear Favorites & Reset Options */}
            <div className="pt-1 flex flex-col gap-2">
              <button
                onClick={handleClearFavs}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Star size={14} className="text-amber-500" />
                  <span>Reset Pinned Favorites Only</span>
                </span>
                <ChevronRight size={14} className="text-zinc-400" />
              </button>

              <button
                onClick={() => setShowResetConfirm(true)}
                className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Trash2 size={14} className="text-rose-500" />
                  <span>{t('clear_data', 'Factory Reset & Clear All Data')}</span>
                </span>
                <ChevronRight size={14} className="text-rose-400" />
              </button>
            </div>

          </div>
        </section>

        {/* 5. Support & About Modals */}
        <section>
          <div className="flex items-center gap-2 mb-2.5 px-1">
            <div className="w-1.5 h-3.5 bg-zinc-400 rounded-full" />
            <h2 className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
              {t('about', 'Support & App Info')}
            </h2>
          </div>
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl shadow-xs border border-slate-100 dark:border-zinc-800/80 overflow-hidden divide-y divide-slate-100 dark:divide-zinc-800/80">
            
            <button 
              onClick={() => setShowHelpModal(true)}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  <CircleHelp size={18} />
                </div>
                <div>
                  <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 block">
                    {t('help_support', 'Help, FAQ & Formulas')}
                  </span>
                  <span className="text-[11px] text-zinc-400">Search tips, keyboard shortcuts & guides</span>
                </div>
              </div>
              <ChevronRight size={18} className="text-zinc-400" />
            </button>

            <button 
              onClick={() => setShowAboutModal(true)}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <Info size={18} />
                </div>
                <div>
                  <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 block">
                    {t('about', 'About Toolixa Pro')}
                  </span>
                  <span className="text-[11px] text-zinc-400">v2.4.0 • 100% Client-Side Privacy</span>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/60 rounded-md">
                v2.4.0
              </span>
            </button>

          </div>
        </section>

        {/* Footer info */}
        <div className="text-center pt-2 pb-4">
          <p className="text-[11px] font-semibold text-zinc-400 dark:text-zinc-500">
            Toolixa Pro • 130+ Offline Utilities
          </p>
          <p className="text-[10px] text-zinc-400/80 mt-0.5">
            Zero Tracking • High-Precision Calculation Engine
          </p>
        </div>

      </div>

      {/* Confirmation Modal for Reset Data */}
      <AnimatePresence>
        {showResetConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 dark:border-zinc-800"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4 mx-auto">
                <Trash2 size={24} />
              </div>
              <h3 className="text-base font-bold text-center text-zinc-900 dark:text-zinc-100 mb-1">
                Clear All App Data?
              </h3>
              <p className="text-xs text-center text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed">
                This will reset your favorites, stored calculations, custom unit preferences, and restore all default settings.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="py-2.5 px-4 rounded-xl border border-slate-200 dark:border-zinc-700 text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    clearAllData();
                  }}
                  className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md shadow-rose-600/20"
                >
                  Reset Everything
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Help & FAQ Modal */}
      <AnimatePresence>
        {showHelpModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-100 dark:border-zinc-800 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                    <CircleHelp size={18} />
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    Help & Knowledge Base
                  </h3>
                </div>
                <button 
                  onClick={() => setShowHelpModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-900"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <div className="p-3 bg-slate-50 dark:bg-zinc-800/50 rounded-2xl border border-slate-100 dark:border-zinc-800">
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-emerald-500" />
                    How to use Quick Search
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Type any tool name, formula keyword (e.g. <i>"discount"</i>, <i>"water"</i>, <i>"emi"</i>, <i>"binary"</i>) on the Home page or any category page to filter tools instantly.
                  </p>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-zinc-800/50 rounded-2xl border border-slate-100 dark:border-zinc-800">
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1 flex items-center gap-1.5">
                    <Star size={14} className="text-amber-500" />
                    Pinning Favorites
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    Click the Star icon at the top right of any tool or converter page to pin it to your Home screen Favorites section for 1-tap quick access.
                  </p>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-zinc-800/50 rounded-2xl border border-slate-100 dark:border-zinc-800">
                  <h4 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1 flex items-center gap-1.5">
                    <Shield size={14} className="text-blue-500" />
                    Offline Privacy & Accuracy
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    All conversion algorithms, mathematical solvers, and loan calculators execute 100% client-side in high IEEE 754 precision without sending your private financial data to any server.
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-zinc-800 flex justify-end">
                <button
                  onClick={() => setShowHelpModal(false)}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-xs shadow-sm hover:bg-emerald-700"
                >
                  Got It
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* About App Modal */}
      <AnimatePresence>
        {showAboutModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-100 dark:border-zinc-800"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-extrabold text-sm">
                    T
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                      Toolixa Pro
                    </h3>
                    <span className="text-[10px] text-zinc-400">Version 2.4.0 (Latest Release)</span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowAboutModal(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-900"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-3 text-xs text-zinc-600 dark:text-zinc-300">
                <p>
                  Toolixa Pro is an all-in-one suite of 130+ utilities, high-precision unit converters, mathematics solvers, and financial calculators.
                </p>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <div className="p-2.5 bg-slate-50 dark:bg-zinc-800/60 rounded-xl border border-slate-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-400 block font-medium">Converters</span>
                    <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">82+ Categories</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-zinc-800/60 rounded-xl border border-slate-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-400 block font-medium">Smart Tools</span>
                    <span className="text-sm font-extrabold text-blue-600 dark:text-blue-400">38+ Utilities</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-zinc-800/60 rounded-xl border border-slate-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-400 block font-medium">Finance & ROI</span>
                    <span className="text-sm font-extrabold text-amber-600 dark:text-amber-400">18+ Calculators</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-zinc-800/60 rounded-xl border border-slate-100 dark:border-zinc-800">
                    <span className="text-[10px] text-zinc-400 block font-medium">Privacy</span>
                    <span className="text-sm font-extrabold text-violet-600 dark:text-violet-400">100% Local</span>
                  </div>
                </div>

                <div className="pt-2 text-[11px] text-zinc-400 text-center">
                  Engineered with React 18, TypeScript & Tailwind CSS.
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-zinc-800 flex justify-end">
                <button
                  onClick={() => setShowAboutModal(false)}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-xs shadow-sm hover:bg-emerald-700"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* About App Modal */}

    </div>
  );
}
