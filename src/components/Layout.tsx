import { Outlet, useLocation } from 'react-router-dom';
import { useLayoutEffect, useRef } from 'react';
import BottomNav from './BottomNav';
import Sidebar from './Sidebar';

const SECTIONS = new Set(['/', '/converters', '/tools', '/finance', '/settings']);

function isSection(path: string): boolean {
  return SECTIONS.has(path);
}

function isTool(path: string): boolean {
  return (
    path.startsWith('/converters/') ||
    path.startsWith('/tools/') ||
    path.startsWith('/finance/')
  );
}

export default function Layout() {
  const location = useLocation();
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevPathRef = useRef<string>(location.pathname);
  const sectionScrollPositions = useRef<Record<string, number>>({});

  // Continuously record scroll position on active section
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const currentPath = location.pathname;
    if (isSection(currentPath)) {
      sectionScrollPositions.current[currentPath] = scrollRef.current.scrollTop;
    }
  };

  useLayoutEffect(() => {
    const prevPath = prevPathRef.current;
    const currentPath = location.pathname;
    const scrollEl = scrollRef.current;

    if (prevPath !== currentPath && scrollEl) {
      const fromTool = isTool(prevPath);
      const toSection = isSection(currentPath);
      const fromSection = isSection(prevPath);
      const toTool = isTool(currentPath);

      if (fromTool && toSection) {
        // Section → Tool → Back: Return to exact position in the section where the tool was opened
        const targetScroll = sectionScrollPositions.current[currentPath] ?? 0;
        
        const applyScroll = () => {
          if (scrollRef.current) {
            scrollRef.current.scrollTop = targetScroll;
          }
        };

        applyScroll();
        const frameId = requestAnimationFrame(applyScroll);
        const t1 = setTimeout(applyScroll, 25);
        const t2 = setTimeout(applyScroll, 75);
        const t3 = setTimeout(applyScroll, 150);

        prevPathRef.current = currentPath;
        return () => {
          cancelAnimationFrame(frameId);
          clearTimeout(t1);
          clearTimeout(t2);
          clearTimeout(t3);
        };
      } else if (fromSection && toSection) {
        // Section → Section: When entering a different section, always start from the top
        sectionScrollPositions.current[currentPath] = 0;
        scrollEl.scrollTop = 0;
        scrollEl.scrollTo(0, 0);
        window.scrollTo(0, 0);
      } else if (toTool) {
        // Entering a tool: always start tool from top
        scrollEl.scrollTop = 0;
        scrollEl.scrollTo(0, 0);
        window.scrollTo(0, 0);
      } else {
        // Other transitions: default to top
        scrollEl.scrollTop = 0;
        scrollEl.scrollTo(0, 0);
        window.scrollTo(0, 0);
      }
    }

    prevPathRef.current = currentPath;
  }, [location.pathname]);

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-50 dark:bg-[#090D14] text-zinc-900 dark:text-zinc-50 font-sans">
      <Sidebar />
      <main 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto pb-16 md:pb-0"
      >
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}

