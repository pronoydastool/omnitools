import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Search, Layers, Wrench, ArrowLeftRight, SlidersHorizontal, 
  ArrowLeft, Info, Star, Hash, DollarSign,
  ChevronRight, ChevronLeft, Check, X, Compass
} from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
  bottom: number;
  right: number;
  centerX: number;
  centerY: number;
}

export default function OnboardingTour() {
  const {
    isTourActive,
    tourType,
    currentStepIndex,
    currentStep,
    totalSteps,
    nextStep,
    prevStep,
    skipTour,
    finishTour,
    activeToolName,
  } = useOnboarding();

  const [rect, setRect] = useState<TargetRect | null>(null);
  const [viewport, setViewport] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [isReady, setIsReady] = useState(false);
  const animFrameRef = useRef<number | null>(null);

  // Icon mapping for steps
  const renderStepIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles size={18} className="text-amber-500 fill-amber-500/20" />;
      case 'Search':
        return <Search size={18} className="text-emerald-500" />;
      case 'Layers':
        return <Layers size={18} className="text-teal-500" />;
      case 'Wrench':
        return <Wrench size={18} className="text-blue-500" />;
      case 'ArrowLeftRight':
        return <ArrowLeftRight size={18} className="text-violet-500" />;
      case 'SlidersHorizontal':
        return <SlidersHorizontal size={18} className="text-emerald-500" />;
      case 'ArrowLeft':
        return <ArrowLeft size={18} className="text-emerald-500" />;
      case 'Info':
        return <Info size={18} className="text-blue-500" />;
      case 'Star':
        return <Star size={18} className="text-amber-500 fill-amber-500/20" />;
      case 'Hash':
        return <Hash size={18} className="text-indigo-500" />;
      case 'DollarSign':
        return <DollarSign size={18} className="text-emerald-600" />;
      default:
        return <Compass size={18} className="text-emerald-500" />;
    }
  };

  // Measure target accurately and compute coordinates
  const computeTargetRect = useCallback((): TargetRect | null => {
    if (!isTourActive || !currentStep?.targetId) return null;

    const el = document.getElementById(currentStep.targetId);
    if (!el) return null;

    const b = el.getBoundingClientRect();
    if (b.width === 0 && b.height === 0) return null;

    const pad = 6;
    const top = Math.max(2, b.top - pad);
    const left = Math.max(2, b.left - pad);
    const width = b.width + pad * 2;
    const height = b.height + pad * 2;

    return {
      top,
      left,
      width,
      height,
      bottom: top + height,
      right: left + width,
      centerX: left + width / 2,
      centerY: top + height / 2,
    };
  }, [isTourActive, currentStep?.targetId]);

  // Scroll element into view comfortably when step changes
  useEffect(() => {
    if (!isTourActive || !currentStep?.targetId) return;

    setIsReady(false);

    const scrollTargetIntoComfortView = () => {
      const el = document.getElementById(currentStep.targetId);
      if (!el) return;

      const mainEl = document.querySelector('main');
      const b = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // If out of comfortable viewport range, scroll
      if (b.top < 60 || b.bottom > vh - 60) {
        if (mainEl && mainEl.contains(el)) {
          const mainRect = mainEl.getBoundingClientRect();
          const targetOffsetInMain = el.getBoundingClientRect().top - mainRect.top + mainEl.scrollTop;
          const desiredScroll = Math.max(0, targetOffsetInMain - vh * 0.28);
          mainEl.scrollTo({ top: desiredScroll, behavior: 'smooth' });
        } else {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    };

    scrollTargetIntoComfortView();

    // Give DOM time to settle
    const timer = setTimeout(() => {
      const initialRect = computeTargetRect();
      setRect(initialRect);
      setIsReady(true);
    }, 60);

    return () => clearTimeout(timer);
  }, [isTourActive, currentStepIndex, currentStep?.targetId, computeTargetRect]);

  // Efficient event-driven tracking during scroll/resizes with memoized bounds check
  useEffect(() => {
    if (!isTourActive) return;

    let isUpdating = false;

    const syncRect = () => {
      if (isUpdating) return;
      isUpdating = true;

      requestAnimationFrame(() => {
        const next = computeTargetRect();
        setRect(prev => {
          if (!prev && !next) return prev;
          if (!prev || !next) return next;
          // Only trigger state update if position/dimensions actually shifted by >= 0.5px
          if (
            Math.abs(prev.top - next.top) < 0.5 &&
            Math.abs(prev.left - next.left) < 0.5 &&
            Math.abs(prev.width - next.width) < 0.5 &&
            Math.abs(prev.height - next.height) < 0.5
          ) {
            return prev;
          }
          return next;
        });
        isUpdating = false;
      });
    };

    const handleResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
      syncRect();
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', syncRect, { passive: true, capture: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', syncRect, { capture: true });
    };
  }, [isTourActive, computeTargetRect]);

  // Keyboard navigation shortcuts
  useEffect(() => {
    if (!isTourActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        skipTour();
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        nextStep();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevStep();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTourActive, nextStep, prevStep, skipTour]);

  if (!isTourActive) return null;

  const isLastStep = currentStepIndex === totalSteps - 1;
  const isFirstStep = currentStepIndex === 0;

  // Tooltip geometry calculations
  const isMobile = viewport.width < 640;
  const horizontalMargin = 16;
  const cardWidth = Math.min(380, viewport.width - (horizontalMargin * 2));
  const cardApproxHeight = 230;

  let placement: 'top' | 'bottom' | 'center' = currentStep.preferredPosition || 'bottom';
  let tooltipStyle: React.CSSProperties = {};
  let arrowStyle: React.CSSProperties = {};

  if (rect) {
    const isTargetInTopHalf = rect.centerY < (viewport.height / 2);

    if (isMobile) {
      // On mobile screens, anchor cleanly to bottom or top safe margin
      const mobileLeft = Math.max(horizontalMargin, Math.floor((viewport.width - cardWidth) / 2));

      if (isTargetInTopHalf) {
        placement = 'bottom';
        tooltipStyle = {
          bottom: 24,
          left: mobileLeft,
          width: cardWidth,
        };
      } else {
        placement = 'top';
        tooltipStyle = {
          top: 24,
          left: mobileLeft,
          width: cardWidth,
        };
      }
    } else {
      // Desktop / Tablet smart relative anchoring
      const spaceBelow = viewport.height - rect.bottom;
      const spaceAbove = rect.top;

      if (placement === 'bottom' && spaceBelow < cardApproxHeight && spaceAbove > spaceBelow) {
        placement = 'top';
      } else if (placement === 'top' && spaceAbove < cardApproxHeight && spaceBelow > spaceAbove) {
        placement = 'bottom';
      }

      const calculatedLeft = Math.max(
        horizontalMargin,
        Math.min(viewport.width - cardWidth - horizontalMargin, Math.floor(rect.centerX - cardWidth / 2))
      );

      if (placement === 'bottom') {
        tooltipStyle = {
          top: Math.min(viewport.height - cardApproxHeight - 20, rect.bottom + 12),
          left: calculatedLeft,
          width: cardWidth,
        };
        arrowStyle = {
          top: -6,
          left: Math.max(20, Math.min(cardWidth - 20, rect.centerX - calculatedLeft)),
        };
      } else {
        tooltipStyle = {
          bottom: Math.min(viewport.height - 40, (viewport.height - rect.top) + 12),
          left: calculatedLeft,
          width: cardWidth,
        };
        arrowStyle = {
          bottom: -6,
          left: Math.max(20, Math.min(cardWidth - 20, rect.centerX - calculatedLeft)),
        };
      }
    }
  } else {
    placement = 'center';
    const centerLeft = Math.max(horizontalMargin, Math.floor((viewport.width - cardWidth) / 2));
    const centerTop = Math.max(24, Math.floor((viewport.height - cardApproxHeight) / 2));
    tooltipStyle = {
      top: centerTop,
      left: centerLeft,
      width: cardWidth,
    };
  }

  const tourCategoryLabel = tourType === 'home' 
    ? 'Home Walkthrough' 
    : `${activeToolName} Guide`;

  return (
    <div 
      id="tour-modal-overlay"
      className="fixed inset-0 z-50 pointer-events-auto overflow-hidden font-sans select-none"
      onClick={skipTour}
    >
      {/* Pixel-Perfect SVG Spotlight Mask */}
      <svg 
        className="fixed inset-0 w-full h-full pointer-events-none transition-all duration-200"
        viewBox={`0 0 ${viewport.width} ${viewport.height}`}
        preserveAspectRatio="none"
      >
        <defs>
          <mask id="omnitools-tour-mask">
            {/* White solid mask (dimmer cover) */}
            <rect x="0" y="0" width={viewport.width} height={viewport.height} fill="white" />
            
            {/* Cutout over exact target */}
            {rect && (
              <rect
                x={rect.left}
                y={rect.top}
                width={rect.width}
                height={rect.height}
                rx={18}
                ry={18}
                fill="black"
              />
            )}
          </mask>
        </defs>

        {/* Smooth Dark Scrim */}
        <rect
          x="0"
          y="0"
          width={viewport.width}
          height={viewport.height}
          fill="rgba(0, 0, 0, 0.72)"
          mask="url(#omnitools-tour-mask)"
        />
      </svg>

      {/* Target Focus Ring with Pulse Effect */}
      {rect && (
        <div
          style={{
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          }}
          className="fixed rounded-[18px] ring-2 ring-emerald-400 ring-offset-2 ring-offset-transparent pointer-events-none transition-all duration-150 animate-pulse shadow-[0_0_24px_rgba(16,185,129,0.35)]"
        />
      )}

      {/* Tooltip Card with Step Guide */}
      <AnimatePresence mode="wait">
        {isReady && (
          <motion.div
            key={(tourType || 'step') + '-' + currentStep.targetId + '-' + currentStepIndex}
            initial={{ opacity: 0, scale: 0.96, y: placement === 'bottom' ? -8 : 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: placement === 'bottom' ? -8 : 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={tooltipStyle}
            onClick={(e) => e.stopPropagation()}
            className="fixed bg-white dark:bg-zinc-900 rounded-3xl p-5 shadow-2xl border border-slate-200/90 dark:border-zinc-800 text-zinc-900 dark:text-zinc-50 z-50 max-h-[calc(100vh-48px)] overflow-y-auto"
          >
            {/* Directional Arrow Notch */}
            {rect && placement !== 'center' && (
              <div
                style={arrowStyle}
                className="absolute w-3 h-3 bg-white dark:bg-zinc-900 border-t border-l border-slate-200/90 dark:border-zinc-800 rotate-45 -translate-x-1/2 pointer-events-none"
              />
            )}

            {/* Top Bar: Icon, Step Counter & Skip */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-zinc-800 flex items-center justify-center shadow-2xs">
                  {renderStepIcon(currentStep.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                    {currentStep.badge || `Step ${currentStepIndex + 1} of ${totalSteps}`}
                  </span>
                </div>
              </div>

              <button
                onClick={skipTour}
                className="text-xs font-semibold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 flex items-center gap-1 active:scale-95 cursor-pointer"
                aria-label="Skip walkthrough"
              >
                <span>Skip</span>
                <X size={13} />
              </button>
            </div>

            {/* Step Content */}
            <div className="space-y-1.5 mb-4">
              <h3 className="text-base font-extrabold text-zinc-900 dark:text-zinc-100 tracking-tight leading-snug">
                {currentStep.title}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 font-normal leading-relaxed">
                {currentStep.description}
              </p>
            </div>

            {/* Progress Segment Dots */}
            <div className="flex items-center gap-1.5 mb-4">
              {Array.from({ length: totalSteps }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === currentStepIndex
                      ? 'w-6 bg-emerald-500'
                      : idx < currentStepIndex
                      ? 'w-2 bg-emerald-300 dark:bg-emerald-800'
                      : 'w-1.5 bg-slate-200 dark:bg-zinc-700'
                  }`}
                />
              ))}
            </div>

            {/* Interactive Footer Controls */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-zinc-800/80">
              {/* Back Button */}
              <div>
                {!isFirstStep ? (
                  <button
                    onClick={prevStep}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-zinc-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded-xl transition-all active:scale-95 cursor-pointer"
                  >
                    <ChevronLeft size={15} />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-[11px] font-semibold text-zinc-400 px-1 truncate max-w-[130px] block">
                    {tourCategoryLabel}
                  </span>
                )}
              </div>

              {/* Next / Finish Button */}
              <div>
                {isLastStep ? (
                  <button
                    onClick={finishTour}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-extrabold shadow-md shadow-emerald-500/20 transition-all active:scale-95 cursor-pointer"
                  >
                    <Check size={14} strokeWidth={2.5} />
                    <span>Finish Tour</span>
                  </button>
                ) : (
                  <button
                    onClick={nextStep}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-500/20 transition-all active:scale-95 cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight size={14} strokeWidth={2.5} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
