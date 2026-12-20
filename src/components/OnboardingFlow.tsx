import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, X, ChevronLeft, Sparkles, SlidersHorizontal, Calculator, Wrench } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

// Import generated 3D visual assets
import convertMascotImg from '../assets/images/onboard_convert_1788026162021.jpg';
import toolsMascotImg from '../assets/images/onboard_tools_1788026181788.jpg';
import financeMascotImg from '../assets/images/onboard_finance_1788026201641.jpg';

// Preload assets in memory for instantaneous zero-latency slide transitions
const PRELOADED_IMAGES = [convertMascotImg, toolsMascotImg, financeMascotImg];
if (typeof window !== 'undefined') {
  PRELOADED_IMAGES.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

export interface OnboardingScreenData {
  id: string;
  badge: string;
  badgeIcon: React.ElementType;
  titleLines: string[];
  subtitle: string;
  highlightPills: string[];
  theme: {
    bg: string;
    cardBg: string;
    textColor: string;
    titleColor: string;
    subtextColor: string;
    accentColor: string;
    dockBg: string;
    btnBg: string;
    btnTextColor: string;
    btnHoverBg: string;
    dotActive: string;
    dotInactive: string;
    glowColor: string;
  };
  mascotImage: string;
  imageAlt: string;
}

const ONBOARDING_SCREENS: OnboardingScreenData[] = [
  {
    id: 'converters',
    badge: '130+ Converters',
    badgeIcon: SlidersHorizontal,
    titleLines: ['Instant', 'Precision', 'Converters'],
    subtitle: 'Lightning-fast unit conversions across 130+ metric, imperial, currency & scientific measurements with instant dual normal/scientific notation.',
    highlightPills: ['Length & Weight', 'Currency & Data', 'Scientific SI', 'Dual Notation'],
    theme: {
      bg: 'bg-[#48bf5b]',
      cardBg: 'bg-[#a3ecad]',
      textColor: 'text-[#124b1f]',
      titleColor: 'text-[#0d3f18]',
      subtextColor: 'text-[#1c5d2c]',
      accentColor: 'text-[#0a3513]',
      dockBg: 'bg-[#3da64f]',
      btnBg: 'bg-[#1b6b2d]',
      btnTextColor: 'text-white',
      btnHoverBg: 'hover:bg-[#155423]',
      dotActive: 'bg-white shadow-xs shadow-black/20',
      dotInactive: 'bg-white/40',
      glowColor: 'rgba(72, 191, 91, 0.4)',
    },
    mascotImage: convertMascotImg,
    imageAlt: '3D Unit Converter Mascot',
  },
  {
    id: 'tools',
    badge: 'Power Utilities',
    badgeIcon: Wrench,
    titleLines: ['Smart Daily', 'Utilities &', 'Power Tools'],
    subtitle: 'A versatile offline powerhouse: BMI health tracker, secure password fortress, precision stopwatch, QR generator, and developer tools.',
    highlightPills: ['Health & BMI', 'Password Vault', 'Stopwatch & Timer', '100% Offline'],
    theme: {
      bg: 'bg-[#8353ec]',
      cardBg: 'bg-[#c9b7fc]',
      textColor: 'text-[#28125a]',
      titleColor: 'text-[#1d0a46]',
      subtextColor: 'text-[#381d77]',
      accentColor: 'text-[#18073b]',
      dockBg: 'bg-[#723ede]',
      btnBg: 'bg-[#3b1782]',
      btnTextColor: 'text-white',
      btnHoverBg: 'hover:bg-[#2d0f68]',
      dotActive: 'bg-white shadow-xs shadow-black/20',
      dotInactive: 'bg-white/40',
      glowColor: 'rgba(131, 83, 236, 0.4)',
    },
    mascotImage: toolsMascotImg,
    imageAlt: '3D Daily Utilities Mascot',
  },
  {
    id: 'finance',
    badge: 'Wealth Engines',
    badgeIcon: Calculator,
    titleLines: ['Master Your', 'Wealth & Smart', 'Finances'],
    subtitle: 'Plan your financial future with interactive compound interest simulators, loan EMI schedules, retirement planners, and growth forecasts.',
    highlightPills: ['Loan EMI Planner', 'Compound Wealth', 'Retirement Path', 'Payment Visuals'],
    theme: {
      bg: 'bg-[#f5a716]',
      cardBg: 'bg-[#fce182]',
      textColor: 'text-[#4e2c04]',
      titleColor: 'text-[#3c2000]',
      subtextColor: 'text-[#613909]',
      accentColor: 'text-[#2b1700]',
      dockBg: 'bg-[#dc9208]',
      btnBg: 'bg-[#713f00]',
      btnTextColor: 'text-white',
      btnHoverBg: 'hover:bg-[#573000]',
      dotActive: 'bg-white shadow-xs shadow-black/20',
      dotInactive: 'bg-white/40',
      glowColor: 'rgba(245, 167, 22, 0.4)',
    },
    mascotImage: financeMascotImg,
    imageAlt: '3D Finance Calculator Mascot',
  },
];

interface OnboardingFlowProps {
  isOpen: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

export default function OnboardingFlow({ isOpen, onComplete, onSkip }: OnboardingFlowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const { playSound, triggerHaptic } = useSettings();

  const currentScreen = useMemo(() => ONBOARDING_SCREENS[currentIndex], [currentIndex]);
  const isLastScreen = currentIndex === ONBOARDING_SCREENS.length - 1;
  const isFirstScreen = currentIndex === 0;

  const handleNext = useCallback(() => {
    playSound('tap');
    triggerHaptic(20);

    if (currentIndex < ONBOARDING_SCREENS.length - 1) {
      setDirection(1);
      setCurrentIndex(prev => prev + 1);
    } else {
      playSound('success');
      triggerHaptic([30, 40, 50]);
      onComplete();
    }
  }, [currentIndex, onComplete, playSound, triggerHaptic]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      playSound('tap');
      triggerHaptic(20);
      setDirection(-1);
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex, playSound, triggerHaptic]);

  const handleSkip = useCallback(() => {
    playSound('tap');
    triggerHaptic(20);
    onSkip();
  }, [onSkip, playSound, triggerHaptic]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleSkip();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleNext, handlePrev, handleSkip]);

  if (!isOpen) return null;

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30, mass: 0.8 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.2 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { type: 'spring' as const, stiffness: 300, damping: 30, mass: 0.8 },
        opacity: { duration: 0.16 },
        scale: { duration: 0.16 },
      },
    }),
  };

  return (
    <div 
      id="onboarding-flow-container"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 backdrop-blur-xs select-none font-sans overflow-hidden p-0 sm:p-4 md:p-6"
    >
      {/* Smartphone-Sized Frame Container */}
      <div className="relative w-full h-full sm:h-[844px] sm:max-w-[390px] sm:rounded-[44px] shadow-2xl overflow-hidden flex flex-col justify-between border-0 sm:border-8 sm:border-zinc-800/80 sm:ring-1 sm:ring-white/10">
        
        {/* Animated Slide Viewport */}
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentScreen.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              const swipeThreshold = 40;
              if (info.offset.x < -swipeThreshold) {
                handleNext();
              } else if (info.offset.x > swipeThreshold) {
                handlePrev();
              }
            }}
            className={`absolute inset-0 flex flex-col justify-between ${currentScreen.theme.bg} p-5 sm:p-6 transform-gpu will-change-transform`}
          >
            {/* TOP HEADER CONTROLS */}
            <div className="relative z-30 flex items-center justify-between pt-2">
              {/* Back button or Toolixa Brand */}
              <div>
                {!isFirstScreen ? (
                  <button
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-full bg-black/15 hover:bg-black/25 active:scale-90 text-white flex items-center justify-center transition-all cursor-pointer shadow-xs"
                    aria-label="Previous screen"
                  >
                    <ChevronLeft size={20} strokeWidth={2.5} />
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/15 text-white/90 text-xs font-black tracking-wide uppercase">
                    <Sparkles size={13} className="text-amber-300 fill-amber-300" />
                    <span>Toolixa</span>
                  </div>
                )}
              </div>

              {/* Skip Button */}
              <button
                onClick={handleSkip}
                className="px-4 py-1.5 rounded-full bg-black/15 hover:bg-black/25 active:scale-95 text-white text-xs font-extrabold tracking-wider transition-all cursor-pointer flex items-center gap-1"
                aria-label="Skip onboarding"
              >
                <span>Skip</span>
                <X size={13} strokeWidth={2.5} />
              </button>
            </div>

            {/* MAIN LAYERED INNER CARD (Inspired by Reference Design) */}
            <div className={`relative z-20 mt-3 flex-1 ${currentScreen.theme.cardBg} rounded-[36px] p-6 sm:p-7 shadow-lg flex flex-col justify-between overflow-hidden border border-white/20`}>
              
              {/* Top Text Content Area */}
              <div className="space-y-3 z-20">
                {/* 4-Dot Decorative Accent (From Reference Image) */}
                <div className="flex flex-col gap-1 w-2 mb-1 opacity-70">
                  <span className={`w-1.5 h-1.5 rounded-full ${currentScreen.theme.textColor} bg-current`} />
                  <span className={`w-1.5 h-1.5 rounded-full ${currentScreen.theme.textColor} bg-current`} />
                  <span className={`w-1.5 h-1.5 rounded-full ${currentScreen.theme.textColor} bg-current`} />
                  <span className={`w-1.5 h-1.5 rounded-full ${currentScreen.theme.textColor} bg-current`} />
                </div>

                {/* Bold 3-Line Title */}
                <div className="space-y-0.5">
                  {currentScreen.titleLines.map((line, idx) => (
                    <h1
                      key={line + idx}
                      className={`text-[32px] sm:text-[34px] font-black leading-[1.12] tracking-tight ${currentScreen.theme.titleColor}`}
                    >
                      {line}
                    </h1>
                  ))}
                </div>

                {/* Subtitle Description */}
                <p
                  className={`text-[13px] sm:text-[14px] leading-relaxed font-semibold ${currentScreen.theme.subtextColor} max-w-[280px] pt-1`}
                >
                  {currentScreen.subtitle}
                </p>
              </div>

              {/* 3D CHARACTER / MASCOT ILLUSTRATION (Peeking with Dimensional Shadows) */}
              <div className="relative w-full h-[210px] sm:h-[230px] flex items-end justify-center pointer-events-none z-10 -mb-4">
                <div className="relative w-full h-full flex items-end justify-center">
                  {/* Soft Dimensional Ambient Glow */}
                  <div 
                    className="absolute bottom-4 w-40 h-40 rounded-full blur-xl opacity-50 pointer-events-none"
                    style={{ backgroundColor: currentScreen.theme.glowColor }}
                  />

                  {/* 3D Mascot Image */}
                  <img
                    src={currentScreen.mascotImage}
                    alt={currentScreen.imageAlt}
                    decoding="async"
                    loading="eager"
                    className="h-full w-auto object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.22)] rounded-2xl select-none will-change-transform"
                    draggable={false}
                  />
                </div>
              </div>
            </div>

            {/* DISTINCTIVE SCULPTED BOTTOM FLOATING DOCK (Inspired by Reference Design) */}
            <div className="relative z-30 pt-4 pb-2 px-1">
              <div className={`w-full ${currentScreen.theme.dockBg} rounded-full py-2.5 px-4 shadow-xl flex items-center justify-between border border-white/20`}>
                
                {/* Modern Pagination Indicator Dots */}
                <div className="flex items-center gap-2 pl-2">
                  {ONBOARDING_SCREENS.map((screen, idx) => (
                    <button
                      key={screen.id}
                      onClick={() => {
                        setDirection(idx > currentIndex ? 1 : -1);
                        setCurrentIndex(idx);
                        playSound('tap');
                        triggerHaptic(15);
                      }}
                      className="group p-1 focus:outline-hidden"
                      aria-label={`Go to slide ${idx + 1}`}
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-200 ${
                          idx === currentIndex
                            ? `w-7 ${currentScreen.theme.dotActive}`
                            : `w-2 ${currentScreen.theme.dotInactive} group-hover:bg-white/60`
                        }`}
                      />
                    </button>
                  ))}
                </div>

                {/* Primary Action Button (Next or Get Started) */}
                <motion.button
                  whileTap={{ scale: 0.94 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={handleNext}
                  className={`inline-flex items-center gap-2 py-2.5 px-5 rounded-full font-black text-xs sm:text-sm tracking-wide shadow-md transition-all cursor-pointer ${currentScreen.theme.btnBg} ${currentScreen.theme.btnTextColor} ${currentScreen.theme.btnHoverBg}`}
                >
                  {isLastScreen ? (
                    <>
                      <span>Get Started</span>
                      <Check size={16} strokeWidth={3} />
                    </>
                  ) : (
                    <>
                      <span>Next</span>
                      <ArrowRight size={16} strokeWidth={3} />
                    </>
                  )}
                </motion.button>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
