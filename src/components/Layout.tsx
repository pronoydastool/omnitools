import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import BottomNav from './BottomNav';

export default function Layout() {
  const location = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollPositions = useRef<Record<string, number>>({});

  // Restore scroll when location changes
  useEffect(() => {
    const mainElement = scrollRef.current;
    if (!mainElement) return;

    // Save current position before changing
    // Note: This might be tricky with AnimatePresence mode="wait"
    // because the component might have already changed.
    
    const savedPos = sessionStorage.getItem(`scroll-${location.pathname}`);
    if (savedPos) {
      // Small delay to ensure content is rendered and layout is stable
      setTimeout(() => {
        if (mainElement) {
          mainElement.scrollTo(0, parseInt(savedPos, 10));
        }
      }, 50);
    } else {
      mainElement.scrollTo(0, 0);
    }

    const handleScroll = () => {
      if (mainElement) {
        sessionStorage.setItem(`scroll-${location.pathname}`, mainElement.scrollTop.toString());
      }
    };

    mainElement.addEventListener('scroll', handleScroll);
    return () => {
      mainElement.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname]);

  return (
    <div className="flex flex-col h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans">
      <main 
        ref={scrollRef}
        className="flex-1 overflow-y-auto pb-16"
      >
        <AnimatePresence mode="wait">
          <div key={location.pathname} className="h-full">
            <Outlet />
          </div>
        </AnimatePresence>
      </main>
      <BottomNav />
    </div>
  );
}
