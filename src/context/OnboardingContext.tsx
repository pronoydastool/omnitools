import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSettings } from './SettingsContext';
import { converters } from '../data/converters';
import { tools } from '../data/tools';
import { finance } from '../data/finance';

export interface TourStep {
  targetId: string;
  title: string;
  description: string;
  iconName?: string;
  badge?: string;
  preferredPosition?: 'top' | 'bottom' | 'center';
}

export type TourType = 'home' | 'tool';

interface OnboardingContextType {
  // Full-Screen Multi-Screen Welcome Flow
  isWelcomeFlowOpen: boolean;
  startWelcomeFlow: () => void;
  completeWelcomeFlow: () => void;
  skipWelcomeFlow: () => void;
  hasCompletedWelcomeFlow: boolean;

  // Contextual Interactive Spotlight Tour (Home & Tools)
  isTourActive: boolean;
  tourType: TourType | null;
  currentStepIndex: number;
  currentStep: TourStep;
  totalSteps: number;
  startHomeTour: () => void;
  startToolTour: (targetPath?: string) => void;
  startTour: (type?: TourType, targetPath?: string) => void;
  nextStep: () => void;
  prevStep: () => void;
  skipTour: () => void;
  finishTour: () => void;
  hasCompletedHomeTour: boolean;
  hasCompletedToolTour: boolean;
  activeToolName: string;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

const ONBOARDING_COMPLETED_KEY = 'omnitools_onboarding_completed_v1';
const WELCOME_FLOW_STORAGE_KEY = 'omnitools_welcome_screens_completed_v1';
const HOME_TOUR_STORAGE_KEY = 'omnitools_home_tour_completed_v1';
const TOOL_TOUR_STORAGE_KEY = 'omnitools_tool_tour_completed_v1';

// Helper to check if onboarding was already completed in the past
function checkIsOnboardingCompleted(): boolean {
  try {
    return (
      localStorage.getItem(ONBOARDING_COMPLETED_KEY) === 'true' ||
      localStorage.getItem(WELCOME_FLOW_STORAGE_KEY) === 'true'
    );
  } catch {
    return false;
  }
}

// Helper to determine if a route is a tool/converter/finance detail page
export function getToolDetailsFromPath(pathname: string) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length < 2) return null;

  const [section, id] = segments;

  if (section === 'converters') {
    const item = converters.find(c => c.id === id);
    return {
      type: 'converter' as const,
      id,
      name: item ? item.name : 'Unit Converter',
      item,
    };
  }

  if (section === 'tools') {
    const item = tools.find(t => t.id === id);
    return {
      type: 'tool' as const,
      id,
      name: item ? item.name : 'Tool',
      item,
    };
  }

  if (section === 'finance') {
    const item = finance.find(f => f.id === id);
    return {
      type: 'finance' as const,
      id,
      name: item ? item.name : 'Financial Calculator',
      item,
    };
  }

  return null;
}

export const HOME_TOUR_STEPS: TourStep[] = [
  {
    targetId: 'tour-header',
    title: 'Welcome to Toolixa Pro',
    description: 'Your all-in-one offline toolbox featuring 130+ precision unit converters, utility tools, and financial calculators with zero tracking.',
    iconName: 'Sparkles',
    badge: 'Step 1 of 6',
    preferredPosition: 'bottom',
  },
  {
    targetId: 'tour-search-bar',
    title: 'Universal Instant Search',
    description: 'Quickly find any converter, tool, formula, or calculation keyword in real time with instant filtering.',
    iconName: 'Search',
    badge: 'Step 2 of 6',
    preferredPosition: 'bottom',
  },
  {
    targetId: 'tour-featured-carousel',
    title: 'Featured Hubs & Calculators',
    description: 'Interactive cards highlighting specialized suites like the Smart Financial Hub, Health Trackers, and Science engines.',
    iconName: 'Layers',
    badge: 'Step 3 of 6',
    preferredPosition: 'bottom',
  },
  {
    targetId: 'tour-quick-categories',
    title: '1-Tap Category Grid',
    description: 'Direct shortcuts to jump straight into Converters (130+ unit types), Utility Tools, Finance calculators, and System Settings.',
    iconName: 'Wrench',
    badge: 'Step 4 of 6',
    preferredPosition: 'top',
  },
  {
    targetId: 'tour-bottom-nav',
    title: 'Bottom Navigation Bar',
    description: 'Effortlessly switch between main sections. Whenever you return from any tool, your exact scroll position in the catalog is preserved.',
    iconName: 'ArrowLeftRight',
    badge: 'Step 5 of 6',
    preferredPosition: 'top',
  },
  {
    targetId: 'tour-settings-shortcut',
    title: 'Customization & Offline Backup',
    description: 'Personalize themes, sound effects, haptics, precision settings, formula guides, and export/import full offline JSON backups.',
    iconName: 'SlidersHorizontal',
    badge: 'Step 6 of 6',
    preferredPosition: 'bottom',
  },
];

// Generate dynamic, tool-specific steps based on which tool the user opened
export function generateToolSteps(pathname: string): TourStep[] {
  const toolInfo = getToolDetailsFromPath(pathname);

  if (toolInfo?.type === 'converter') {
    return [
      {
        targetId: 'tour-tool-header',
        title: `${toolInfo.name} Converter`,
        description: `Welcome to ${toolInfo.name}! You can convert across any supported unit in real time. Tap the back arrow anytime to return to your exact position in the Converters catalog.`,
        iconName: 'ArrowLeft',
        badge: 'Step 1 of 5',
        preferredPosition: 'bottom',
      },
      {
        targetId: 'tour-info-btn',
        title: 'Formulas & Definitions (ⓘ)',
        description: `Tap the info button anytime to view conversion formulas, base SI units, mathematical ratios, and technical background for ${toolInfo.name}.`,
        iconName: 'Info',
        badge: 'Step 2 of 5',
        preferredPosition: 'bottom',
      },
      {
        targetId: 'tour-fav-btn',
        title: 'Quick Favorites Bookmark (⭐)',
        description: 'Pin this converter directly to your Home screen favorites deck for instant 1-tap offline access.',
        iconName: 'Star',
        badge: 'Step 3 of 5',
        preferredPosition: 'bottom',
      },
      {
        targetId: 'tour-converter-from-card',
        title: 'Input Value & Unit Selectors',
        description: 'Type any quantity and select your source unit. The system recalculates all results instantly with zero lag.',
        iconName: 'SlidersHorizontal',
        badge: 'Step 4 of 5',
        preferredPosition: 'bottom',
      },
      {
        targetId: 'tour-converter-result-card',
        title: 'Dual Notation (Normal & Scientific)',
        description: 'Switch between Decimal (Normal) and Exponential (Scientific powers of 10) notation. Tap copy on any breakdown card to use anywhere.',
        iconName: 'Hash',
        badge: 'Step 5 of 5',
        preferredPosition: 'top',
      },
    ];
  }

  if (toolInfo?.type === 'finance') {
    return [
      {
        targetId: 'tour-tool-header',
        title: `${toolInfo.name} Calculator`,
        description: `Welcome to the ${toolInfo.name} calculator! Tap the back button anytime to return to your exact spot in the Finance Hub.`,
        iconName: 'ArrowLeft',
        badge: 'Step 1 of 4',
        preferredPosition: 'bottom',
      },
      {
        targetId: 'tour-info-btn',
        title: 'Financial Formulas & Logic (ⓘ)',
        description: 'Tap ⓘ to understand the mathematical formulas, compounding models, and financial equations used for calculations.',
        iconName: 'Info',
        badge: 'Step 2 of 4',
        preferredPosition: 'bottom',
      },
      {
        targetId: 'tour-fav-btn',
        title: 'Save to Favorites (⭐)',
        description: 'Pin this calculator to your Home screen favorites for rapid access whenever you plan your finances.',
        iconName: 'Star',
        badge: 'Step 3 of 4',
        preferredPosition: 'bottom',
      },
      {
        targetId: 'tour-finance-body',
        title: 'Live Projections & Breakdowns',
        description: 'Enter principal amounts, interest rates, or tenure to view interactive summaries, visual charts, and payment schedules.',
        iconName: 'DollarSign',
        badge: 'Step 4 of 4',
        preferredPosition: 'top',
      },
    ];
  }

  // General utility tool
  const toolName = toolInfo?.name || 'Utility Tool';
  return [
    {
      targetId: 'tour-tool-header',
      title: `${toolName}`,
      description: `Welcome to ${toolName}! Tap the back arrow anytime to return to your exact scroll position in the Tools catalog.`,
      iconName: 'ArrowLeft',
      badge: 'Step 1 of 4',
      preferredPosition: 'bottom',
    },
    {
      targetId: 'tour-info-btn',
      title: 'Formulas & Science Guide (ⓘ)',
      description: `Tap ⓘ to review underlying scientific formulas, algorithms, reference charts, and helpful instructions for ${toolName}.`,
      iconName: 'Info',
      badge: 'Step 2 of 4',
      preferredPosition: 'bottom',
    },
    {
      targetId: 'tour-fav-btn',
      title: 'Bookmark to Favorites (⭐)',
      description: `Pin ${toolName} to your Home screen favorites bar for quick offline access anytime.`,
      iconName: 'Star',
      badge: 'Step 3 of 4',
      preferredPosition: 'bottom',
    },
    {
      targetId: 'tour-tool-body',
      title: 'Interactive Controls & Results',
      description: 'Adjust inputs, toggles, and sliders. All calculations run entirely offline on your device with instant feedback.',
      iconName: 'Wrench',
      badge: 'Step 4 of 4',
      preferredPosition: 'top',
    },
  ];
}

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  // Multi-Screen Welcome Flow state
  const [hasCompletedWelcomeFlow, setHasCompletedWelcomeFlow] = useState<boolean>(() => {
    return checkIsOnboardingCompleted();
  });
  const [isWelcomeFlowOpen, setIsWelcomeFlowOpen] = useState(false);

  // Spotlight Tour state
  const [isTourActive, setIsTourActive] = useState(false);
  const [tourType, setTourType] = useState<TourType | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const [hasCompletedHomeTour, setHasCompletedHomeTour] = useState<boolean>(() => {
    return checkIsOnboardingCompleted() || localStorage.getItem(HOME_TOUR_STORAGE_KEY) === 'true';
  });

  const [hasCompletedToolTour, setHasCompletedToolTour] = useState<boolean>(() => {
    return checkIsOnboardingCompleted() || localStorage.getItem(TOOL_TOUR_STORAGE_KEY) === 'true';
  });

  const navigate = useNavigate();
  const location = useLocation();
  const { playSound, triggerHaptic } = useSettings();

  const toolInfo = useMemo(() => getToolDetailsFromPath(location.pathname), [location.pathname]);

  // Determine active steps based on tourType
  const steps = useMemo(() => {
    if (tourType === 'home') {
      return HOME_TOUR_STEPS;
    }
    return generateToolSteps(location.pathname);
  }, [tourType, location.pathname]);

  // Initial App Launch Trigger: Show Welcome / Onboarding Flow ONLY on the user's first-ever visit
  useEffect(() => {
    const isCompleted = checkIsOnboardingCompleted();
    if (!isCompleted && !isWelcomeFlowOpen) {
      const timer = setTimeout(() => {
        setIsWelcomeFlowOpen(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isWelcomeFlowOpen]);

  // Mark all onboarding as permanently completed in persistent local storage
  const markOnboardingPermanentlyCompleted = useCallback(() => {
    try {
      localStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
      localStorage.setItem(WELCOME_FLOW_STORAGE_KEY, 'true');
      localStorage.setItem(HOME_TOUR_STORAGE_KEY, 'true');
      localStorage.setItem(TOOL_TOUR_STORAGE_KEY, 'true');
    } catch {
      // safe fallback if storage access restricted
    }
    setHasCompletedWelcomeFlow(true);
    setHasCompletedHomeTour(true);
    setHasCompletedToolTour(true);
    setIsWelcomeFlowOpen(false);
    setIsTourActive(false);
    setTourType(null);
  }, []);

  // Welcome flow actions
  const startWelcomeFlow = useCallback(() => {
    // If onboarding has already been completed or passed, never launch it again
    if (checkIsOnboardingCompleted() || hasCompletedWelcomeFlow) {
      return;
    }
    playSound('tap');
    triggerHaptic(25);
    setIsWelcomeFlowOpen(true);
  }, [hasCompletedWelcomeFlow, playSound, triggerHaptic]);

  const completeWelcomeFlow = useCallback(() => {
    playSound('success');
    triggerHaptic([30, 40, 50]);
    markOnboardingPermanentlyCompleted();
  }, [markOnboardingPermanentlyCompleted, playSound, triggerHaptic]);

  const skipWelcomeFlow = useCallback(() => {
    playSound('tap');
    triggerHaptic(20);
    markOnboardingPermanentlyCompleted();
  }, [markOnboardingPermanentlyCompleted, playSound, triggerHaptic]);

  // Spotlight Tour actions
  const startHomeTour = useCallback(() => {
    if (checkIsOnboardingCompleted() || hasCompletedWelcomeFlow) {
      return;
    }
    playSound('tap');
    triggerHaptic(25);
    setCurrentStepIndex(0);
    setTourType('home');
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        setIsTourActive(true);
      }, 400);
    } else {
      setIsTourActive(true);
    }
  }, [hasCompletedWelcomeFlow, navigate, location.pathname, playSound, triggerHaptic]);

  const startToolTour = useCallback((targetPath?: string) => {
    if (checkIsOnboardingCompleted() || hasCompletedWelcomeFlow) {
      return;
    }
    playSound('tap');
    triggerHaptic(25);
    setCurrentStepIndex(0);
    setTourType('tool');

    if (targetPath) {
      navigate(targetPath);
      setTimeout(() => {
        setIsTourActive(true);
      }, 400);
    } else if (getToolDetailsFromPath(location.pathname)) {
      setIsTourActive(true);
    } else {
      navigate('/converters/length');
      setTimeout(() => {
        setIsTourActive(true);
      }, 400);
    }
  }, [hasCompletedWelcomeFlow, navigate, location.pathname, playSound, triggerHaptic]);

  const startTour = useCallback((type: TourType = 'home', targetPath?: string) => {
    if (type === 'home') {
      startHomeTour();
    } else {
      startToolTour(targetPath);
    }
  }, [startHomeTour, startToolTour]);

  const finishTour = useCallback(() => {
    playSound('success');
    triggerHaptic([30, 40, 50]);

    if (tourType === 'home') {
      localStorage.setItem(HOME_TOUR_STORAGE_KEY, 'true');
      setHasCompletedHomeTour(true);
    } else {
      // Once first tool tour is finished, permanently disable for all tools
      localStorage.setItem(TOOL_TOUR_STORAGE_KEY, 'true');
      setHasCompletedToolTour(true);
    }

    setIsTourActive(false);
    setTourType(null);
  }, [tourType, playSound, triggerHaptic]);

  const skipTour = useCallback(() => {
    playSound('tap');
    triggerHaptic(20);

    if (tourType === 'home') {
      localStorage.setItem(HOME_TOUR_STORAGE_KEY, 'true');
      setHasCompletedHomeTour(true);
    } else {
      // Once first tool tour is skipped, permanently disable for all tools
      localStorage.setItem(TOOL_TOUR_STORAGE_KEY, 'true');
      setHasCompletedToolTour(true);
    }

    setIsTourActive(false);
    setTourType(null);
  }, [tourType, playSound, triggerHaptic]);

  const nextStep = useCallback(() => {
    playSound('tap');
    triggerHaptic(20);
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      finishTour();
    }
  }, [currentStepIndex, steps.length, finishTour, playSound, triggerHaptic]);

  const prevStep = useCallback(() => {
    playSound('tap');
    triggerHaptic(20);
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex, playSound, triggerHaptic]);

  const currentStep = steps[currentStepIndex] || steps[0];

  return (
    <OnboardingContext.Provider
      value={{
        isWelcomeFlowOpen,
        startWelcomeFlow,
        completeWelcomeFlow,
        skipWelcomeFlow,
        hasCompletedWelcomeFlow,

        isTourActive,
        tourType,
        currentStepIndex,
        currentStep,
        totalSteps: steps.length,
        startHomeTour,
        startToolTour,
        startTour,
        nextStep,
        prevStep,
        skipTour,
        finishTour,
        hasCompletedHomeTour,
        hasCompletedToolTour,
        activeToolName: toolInfo?.name || (tourType === 'home' ? 'Home Screen' : 'Tool'),
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}
