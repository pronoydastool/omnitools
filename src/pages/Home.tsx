import { useState, useMemo, useEffect } from 'react';
import { 
  Search, Sparkles, ArrowRight, X, 
  ArrowLeftRight, Wrench, DollarSign, SlidersHorizontal,
  Layers, ChevronLeft, ChevronRight, CheckCircle2, TrendingUp, ShieldCheck,
  User as UserIcon, LogIn
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import { converters } from '../data/converters';
import { tools } from '../data/tools';
import { finance } from '../data/finance';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';
import { motion, AnimatePresence } from 'framer-motion';
import { searchItems, allItems } from '../utils/search';
import { useFavorites } from '../hooks/useFavorites';
import { useSettings } from '../context/SettingsContext';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { favorites } = useFavorites();
  const { playSound } = useSettings();
  const { user, profile } = useAuth();

  // Dynamic greeting based on time of day
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return t('good_morning', 'Good Morning');
    if (hour < 18) return t('good_afternoon', 'Good Afternoon');
    return t('good_evening', 'Good Evening');
  }, [t]);

  const filteredItems = useMemo(() => (searchQuery ? searchItems(searchQuery) : []), [searchQuery]);
  const favoriteItems = useMemo(() => allItems.filter(item => favorites.includes(item.id)), [favorites]);

  // Quick picks (static slices memoized)
  const popularConverters = useMemo(() => converters.slice(0, 6), []);
  const popularTools = useMemo(() => tools.slice(0, 6), []);
  const popularFinance = useMemo(() => finance.slice(0, 6), []);

  // Slides configuration
  const slides = useMemo(() => [
    {
      id: 'tools',
      badge: '130+ ALL-IN-ONE PRO TOOLS',
      title: 'Get Your Needed Tool',
      description: 'Instant calculations, unit conversions & smart utilities at your fingertips.',
      cta: 'Explore All',
      to: '/tools',
      bgGradient: 'from-emerald-600 via-emerald-700 to-teal-800',
      iconTheme: 'emerald',
      renderArt: () => (
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
          <div className="absolute inset-0 bg-white/15 rounded-3xl backdrop-blur-sm border border-white/20 shadow-inner rotate-6 transition-transform group-hover:rotate-12 duration-300" />
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-emerald-400 to-teal-200 rounded-2xl flex items-center justify-center shadow-lg text-emerald-950">
            <Wrench size={32} strokeWidth={2.2} className="text-emerald-900 drop-shadow-xs" />
          </div>
          {/* Micro badges */}
          <div className="absolute -top-1 -right-1 bg-amber-400 text-amber-950 text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center shadow-md border-2 border-white/40 animate-bounce">
            ⚡
          </div>
          <div className="absolute -bottom-1 -left-1 bg-white/90 text-emerald-700 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shadow-md">
            PRO
          </div>
        </div>
      )
    },
    {
      id: 'converters',
      badge: '82+ UNIT CONVERTERS',
      title: 'Precision Unit Converter',
      description: 'Convert length, weight, speed, pressure, temperature & 80+ units accurately.',
      cta: 'Convert Now',
      to: '/converters',
      bgGradient: 'from-blue-600 via-indigo-700 to-sky-800',
      iconTheme: 'blue',
      renderArt: () => (
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
          <div className="absolute inset-0 bg-white/15 rounded-3xl backdrop-blur-sm border border-white/20 shadow-inner -rotate-6 transition-transform group-hover:-rotate-12 duration-300" />
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-sky-300 to-indigo-200 rounded-2xl flex items-center justify-center shadow-lg text-indigo-950">
            <ArrowLeftRight size={32} strokeWidth={2.2} className="text-indigo-900 drop-shadow-xs" />
          </div>
          {/* Micro badges */}
          <div className="absolute -top-1 -left-1 bg-emerald-400 text-emerald-950 text-[10px] font-black px-1.5 py-0.5 rounded-full shadow-md border border-white/40">
            km/h
          </div>
          <div className="absolute -bottom-1 -right-1 bg-white/90 text-blue-700 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shadow-md">
            °C⇄°F
          </div>
        </div>
      )
    },
    {
      id: 'finance',
      badge: '18+ FINANCE CALCULATORS',
      title: 'Smart Financial Hub',
      description: 'Calculate loan EMI, interest, profit margin, net worth & investment returns.',
      cta: 'Calculate Now',
      to: '/finance',
      bgGradient: 'from-amber-600 via-teal-700 to-emerald-900',
      iconTheme: 'amber',
      renderArt: () => (
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
          <div className="absolute inset-0 bg-white/15 rounded-3xl backdrop-blur-sm border border-white/20 shadow-inner rotate-3 transition-transform group-hover:rotate-6 duration-300" />
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-amber-300 to-yellow-100 rounded-2xl flex items-center justify-center shadow-lg text-amber-950">
            <DollarSign size={34} strokeWidth={2.4} className="text-amber-950 drop-shadow-xs" />
          </div>
          {/* Micro badges */}
          <div className="absolute -top-1 -right-1 bg-emerald-400 text-emerald-950 text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center shadow-md border-2 border-white/40">
            %
          </div>
          <div className="absolute -bottom-1 -left-1 bg-white/90 text-amber-800 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shadow-md">
            ROI
          </div>
        </div>
      )
    }
  ], []);

  // Carousel auto-rotate
  useEffect(() => {
    if (isPaused || searchQuery) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 4800);
    return () => clearInterval(interval);
  }, [isPaused, searchQuery, slides.length]);

  const nextSlide = () => {
    playSound('tap');
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    playSound('tap');
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-full bg-slate-50/70 dark:bg-[#090D14] px-4 pt-6 pb-24 md:px-8 md:pt-10 max-w-lg md:max-w-4xl lg:max-w-5xl mx-auto">
      <SEO 
        canonical="/" 
      />
      
      {/* Top Mobile App Header */}
      <div id="tour-header" className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-xs flex items-center justify-center text-white font-bold text-base">
            <span className="bg-white dark:bg-zinc-900 w-full h-full rounded-[14px] flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-extrabold text-lg">
              T
            </span>
          </div>
          <div>
            <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500 block leading-tight">
              {greeting}
            </span>
            <h1 className="text-base font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-tight">
              Toolixa Pro
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <Link
              to="/profile"
              onClick={() => playSound('tap')}
              className="flex items-center gap-1.5 p-1 pr-2.5 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 shadow-2xs hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
              title="View Account Profile"
            >
              {profile?.photoURL || user.photoURL ? (
                <img
                  src={profile?.photoURL || user.photoURL || ''}
                  alt="avatar"
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-xl object-cover"
                />
              ) : (
                <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center font-bold text-xs">
                  {(profile?.displayName || user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                </div>
              )}
              <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 max-w-[70px] truncate">
                {profile?.displayName || user.displayName || user.email?.split('@')[0]}
              </span>
            </Link>
          ) : (
            <Link
              to="/login"
              onClick={() => playSound('tap')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/50 dark:border-emerald-800/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold hover:bg-emerald-100/60 transition-colors"
              title="Sign In"
            >
              <LogIn size={14} />
              <span>Sign In</span>
            </Link>
          )}

          <Link
            id="tour-settings-shortcut"
            to="/settings"
            onClick={() => playSound('tap')}
            className="w-10 h-10 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300 shadow-2xs hover:bg-slate-50 dark:hover:bg-zinc-800 transition-colors"
            aria-label="Settings"
          >
            <SlidersHorizontal size={18} />
          </Link>
        </div>
      </div>

      {/* Modern Search Bar */}
      <div id="tour-search-bar" className="relative mb-5">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
          <Search size={18} />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-10 py-3.5 bg-white dark:bg-zinc-900/90 border border-slate-100 dark:border-zinc-800/80 rounded-2xl text-sm font-medium text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-all"
          placeholder={t('search_placeholder', 'Search for tools, converters, formulas...')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button
            onClick={() => {
              playSound('tap');
              setSearchQuery('');
            }}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* If Searching, show search results */}
      {searchQuery ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
              {t('search_results', 'Search Results')} ({filteredItems.length})
            </h2>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400"
            >
              Clear
            </button>
          </div>
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
              {filteredItems.map(item => (
                <CategoryCard key={item.id} to={item.to} name={item.name} iconName={item.icon} />
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800">
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {t('no_results', 'No tools found for')} "{searchQuery}"
              </p>
              <p className="text-xs text-zinc-400 mt-1">Try searching "discount", "water", "qr", or "fraction"</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Fully Interactive Feature Hero Carousel */}
          <div 
            id="tour-featured-carousel"
            className="relative overflow-hidden rounded-3xl p-5 text-white shadow-xl group transition-all duration-300"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            {/* Background Gradient & Animated Slides */}
            <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].bgGradient} transition-colors duration-700`} />
            <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="absolute -left-8 -bottom-8 w-40 h-40 rounded-full bg-black/10 blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slides[currentSlide].id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center justify-between gap-3 min-h-[140px]"
                >
                  {/* Left Column Text & CTA */}
                  <div className="flex-1 pr-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-bold text-white mb-2">
                      <Sparkles size={11} className="text-amber-300 fill-amber-300" />
                      <span>{slides[currentSlide].badge}</span>
                    </div>
                    
                    <h2 className="text-lg font-extrabold tracking-tight text-white mb-1 leading-snug line-clamp-1">
                      {slides[currentSlide].title}
                    </h2>
                    
                    <p className="text-[11px] text-white/90 line-clamp-2 mb-3.5 font-normal leading-relaxed">
                      {slides[currentSlide].description}
                    </p>

                    <Link
                      to={slides[currentSlide].to}
                      onClick={() => playSound('tap')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-zinc-900 hover:bg-zinc-50 rounded-xl text-xs font-bold shadow-md transition-transform active:scale-95"
                    >
                      <span>{slides[currentSlide].cta}</span>
                      <ArrowRight size={13} strokeWidth={2.4} />
                    </Link>
                  </div>

                  {/* Right Column Interactive Art Graphic */}
                  <div 
                    onClick={() => {
                      playSound('tap');
                      navigate(slides[currentSlide].to);
                    }}
                    className="flex-shrink-0 cursor-pointer"
                  >
                    {slides[currentSlide].renderArt()}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Pagination Dots & Arrows */}
              <div className="flex items-center justify-between pt-3 mt-1 border-t border-white/10">
                {/* Dots indicator */}
                <div className="flex items-center gap-1.5">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      onClick={() => {
                        playSound('tap');
                        setCurrentSlide(idx);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentSlide === idx ? 'w-5 bg-white shadow-xs' : 'w-1.5 bg-white/40 hover:bg-white/70'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Quick Slide Navigation Arrows */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={prevSlide}
                    className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white text-xs transition-colors"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white text-xs transition-colors"
                    aria-label="Next Slide"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Navigation Grid (4 rounded items like in mockup) */}
          <div id="tour-quick-categories" className="grid grid-cols-4 gap-2.5">
            <Link
              to="/converters"
              onClick={() => playSound('tap')}
              className="flex flex-col items-center justify-center p-3 bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-emerald-200 transition-all active:scale-95"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-1.5">
                <ArrowLeftRight size={19} />
              </div>
              <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 text-center">
                Converters
              </span>
            </Link>

            <Link
              to="/tools"
              onClick={() => playSound('tap')}
              className="flex flex-col items-center justify-center p-3 bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-emerald-200 transition-all active:scale-95"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-1.5">
                <Wrench size={19} />
              </div>
              <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 text-center">
                Tools
              </span>
            </Link>

            <Link
              to="/finance"
              onClick={() => playSound('tap')}
              className="flex flex-col items-center justify-center p-3 bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-emerald-200 transition-all active:scale-95"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-1.5">
                <DollarSign size={19} />
              </div>
              <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 text-center">
                Finance
              </span>
            </Link>

            <Link
              to="/settings"
              onClick={() => playSound('tap')}
              className="flex flex-col items-center justify-center p-3 bg-white dark:bg-zinc-900/90 rounded-2xl border border-slate-100 dark:border-zinc-800/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-emerald-200 transition-all active:scale-95"
            >
              <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-1.5">
                <SlidersHorizontal size={19} />
              </div>
              <span className="text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 text-center">
                Settings
              </span>
            </Link>
          </div>

          {/* Favorites Section (if any favorites exist) */}
          {favoriteItems.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-4 bg-amber-500 rounded-full" />
                  <div>
                    <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                      {t('favorites', 'Favorites')}
                    </h2>
                    <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Your pinned quick tools</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
                {favoriteItems.map(f => (
                  <CategoryCard key={`fav-${f.id}`} to={f.to} name={f.name} iconName={f.icon} />
                ))}
              </div>
            </section>
          )}

          {/* Categories Section (Converters) */}
          <section>
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-emerald-500 rounded-full" />
                <div>
                  <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                    {t('unit_converters', 'Unit Converters')}
                  </h2>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500">All categories of units</p>
                </div>
              </div>
              <Link 
                to="/converters" 
                onClick={() => playSound('tap')}
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-1"
              >
                <span>{t('see_all', 'See all')}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
              {popularConverters.map(c => (
                <CategoryCard key={c.id} to={`/converters/${c.id}`} name={c.name} iconName={c.icon} />
              ))}
            </div>
          </section>

          {/* Tools You May Need Section */}
          <section>
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-blue-500 rounded-full" />
                <div>
                  <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                    {t('tools_you_may_need', 'Tools you may need')}
                  </h2>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Essential utilities & math</p>
                </div>
              </div>
              <Link 
                to="/tools" 
                onClick={() => playSound('tap')}
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-1"
              >
                <span>{t('see_all', 'See all')}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
              {popularTools.map(t => (
                <CategoryCard key={t.id} to={`/tools/${t.id}`} name={t.name} iconName={t.icon} />
              ))}
            </div>
          </section>

          {/* Finance Section */}
          <section>
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-amber-500 rounded-full" />
                <div>
                  <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
                    {t('finance', 'Finance & Business')}
                  </h2>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Money, loan & profit tools</p>
                </div>
              </div>
              <Link 
                to="/finance" 
                onClick={() => playSound('tap')}
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 flex items-center gap-1"
              >
                <span>{t('see_all', 'See all')}</span>
                <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
              {popularFinance.map(f => (
                <CategoryCard key={f.id} to={`/finance/${f.id}`} name={f.name} iconName={f.icon} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
