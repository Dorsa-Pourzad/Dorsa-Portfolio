import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import type { ThemeMode } from '@/hooks/useTheme';

interface GlassNavProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export function GlassNav({ theme, onToggleTheme }: GlassNavProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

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

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-4 z-40 flex flex-col items-center px-3 sm:top-5 sm:px-6"
    >
      <nav
        aria-label="Primary"
        className="liquid-glass-pill flex w-full max-w-3xl items-center justify-between gap-2 rounded-full px-3 py-1.5 sm:w-auto sm:gap-3 sm:px-3"
      >
        {/* Left: Clean Editorial Monogram + crisp iOS hairline divider */}
        <a
          href="#home"
          onClick={() => {
            setActiveId('home');
            setMobileMenuOpen(false);
          }}
          className="group flex shrink-0 items-center gap-0.5 rounded-full py-0.5 pl-1.5 pr-1 transition-opacity hover:opacity-90 sm:pl-2.5 sm:pr-1.5"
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

        {/* Center: Desktop iOS Segmented Control */}
        <div className="hidden items-center gap-1 sm:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`relative flex items-center whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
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
                <span>{item.label}</span>
              </a>
            );
          })}

          <a
            href={PROFILE.resumeUrl}
            download="Dorsa-Pourzad-Resume-Portfolio.pdf"
            className="ml-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent-cherry)] px-3.5 py-1.5 text-[12px] font-semibold text-[#F6F1E9] shadow-[0_6px_18px_-6px_var(--accent-cherry-glow)] transition-all hover:scale-[1.03] hover:brightness-110 active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </div>

        {/* Right: Theme Toggle + Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-2 pr-0.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="relative flex h-8 w-13 items-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-bg-subtle)] p-1 transition-colors hover:border-[var(--accent-brown)] sm:w-14"
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 34 }}
              className={`flex h-6 w-6 items-center justify-center rounded-full shadow-sm ${
                theme === 'dark'
                  ? 'ml-auto bg-[#F6F1E9] text-[#0B1221]'
                  : 'mr-auto bg-[#142038] text-[#F6F1E9]'
              }`}
            >
              {theme === 'dark' ? (
                <Moon className="h-3.5 w-3.5" />
              ) : (
                <Sun className="h-3.5 w-3.5" />
              )}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cherry)]/50 sm:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Frosted Liquid Glass Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="liquid-glass-strong mt-2.5 w-full max-w-3xl overflow-hidden rounded-3xl p-2 shadow-2xl sm:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-cherry-soft)] text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--glass-bg-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cherry)]"
                      />
                    )}
                  </a>
                );
              })}

              <a
                href={PROFILE.resumeUrl}
                download="Dorsa-Pourzad-Resume-Portfolio.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 flex items-center justify-between rounded-2xl bg-[var(--accent-cherry)] px-4 py-2.5 text-sm font-semibold text-[#F6F1E9] shadow-[0_6px_18px_-6px_var(--accent-cherry-glow)] transition-all hover:brightness-110"
              >
                <span className="inline-flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Download Resume
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-wider opacity-85">
                  PDF
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
