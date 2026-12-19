import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '@/hooks/useTheme';

interface GlassNavProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', mobileLabel: 'Home' },
  { id: 'work', label: 'Work', mobileLabel: 'Work' },
  { id: 'experience', label: 'Experience', mobileLabel: 'Exp' },
  { id: 'skills', label: 'Skills', mobileLabel: 'Skills' },
  { id: 'contact', label: 'Contact', mobileLabel: 'Contact' },
] as const;

export function GlassNav({ theme, onToggleTheme }: GlassNavProps) {
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-3 sm:top-5 sm:px-6">
      <nav
        aria-label="Primary"
        className="liquid-glass-pill flex w-full max-w-3xl items-center justify-between gap-2 rounded-full px-2.5 py-1.5 sm:w-auto sm:gap-3 sm:px-3"
      >
        {/* Left: Clean Editorial Monogram + crisp iOS hairline divider */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-0.5 rounded-full pl-2 pr-1 py-0.5 transition-opacity hover:opacity-90 sm:pl-2.5 sm:pr-1.5"
        >
          <span className="font-serif-editorial text-xl italic leading-none tracking-tight text-[var(--text-primary)] sm:text-[22px]">
            Dorsa
          </span>
          <span
            aria-hidden="true"
            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-cherry)] transition-transform duration-300 group-hover:scale-125"
          />
        </a>

        <span
          aria-hidden="true"
          className="hidden h-4 w-[1px] shrink-0 bg-[var(--glass-border-strong)] sm:block"
        />

        {/* Center: iOS Segmented Control */}
        <div className="no-scrollbar flex items-center gap-0.5 overflow-x-auto sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors sm:px-3.5 sm:py-1.5 sm:text-[13px] ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="ios-nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="liquid-glass-strong absolute inset-0 -z-10 rounded-full"
                  />
                )}
                <span className="sm:hidden">{item.mobileLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </a>
            );
          })}
        </div>

        {/* Right: iOS Theme Toggle */}
        <div className="flex shrink-0 items-center pr-0.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="relative flex h-7 w-11 items-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-bg-subtle)] p-0.5 transition-colors hover:border-[var(--accent-brown)] sm:h-8 sm:w-14 sm:p-1"
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 34 }}
              className={`flex h-5 w-5 items-center justify-center rounded-full shadow-sm sm:h-6 sm:w-6 ${
                theme === 'dark'
                  ? 'ml-auto bg-[#F6F1E9] text-[#0B1221]'
                  : 'mr-auto bg-[#142038] text-[#F6F1E9]'
              }`}
            >
              {theme === 'dark' ? (
                <Moon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              ) : (
                <Sun className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              )}
            </motion.span>
          </button>
        </div>
      </nav>
    </header>
  );
}
