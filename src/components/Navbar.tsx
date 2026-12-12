import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { ThemeMode } from '../utils/themeDetection';

interface NavbarProps {
  resumeButtonLabel: string;
  onOpenResumeModal: () => void;
  activeSection: string;
  scrollProgress: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'case-studies', label: 'Case Studies', href: '#case-studies' },
  { id: 'architecture', label: 'Architecture', href: '#architecture' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  resumeButtonLabel,
  onOpenResumeModal,
  activeSection,
  scrollProgress,
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const clampedProgress = Math.min(1, Math.max(0, scrollProgress));
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#FAFAFA]/95 dark:bg-[#0B0F19]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 transition-colors">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#overview"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#111827] dark:text-slate-50 hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
        >
          Shubham Yadav
        </a>

        {/* Zone 2: 5 concise single-line navigation links with scroll-spy highlight */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563] dark:text-slate-400"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#1D4ED8] dark:text-[#60A5FA] font-semibold'
                    : 'text-[#4B5563] dark:text-slate-400 hover:text-[#111827] dark:hover:text-slate-100'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#1D4ED8] dark:bg-[#60A5FA] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Single primary CTA + Mobile Drawer trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111827] text-[#4B5563] dark:text-slate-300 hover:text-[#111827] dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600 transition-colors shrink-0"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenResumeModal}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#111827] dark:bg-[#2563EB] hover:bg-[#1D4ED8] dark:hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {resumeButtonLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#111827] dark:text-slate-100 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle 2px cobalt reading progress line (compositor-only scaleX) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full bg-[#1D4ED8] dark:bg-[#60A5FA] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${clampedProgress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#111827] border-b border-slate-200 dark:border-slate-800 shadow-lg px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-3 text-base font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#1D4ED8] dark:text-[#60A5FA] bg-[#EFF6FF] dark:bg-[#1E3A8A]/30 font-semibold'
                      : 'text-[#111827] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResumeModal();
                }}
                className="w-full py-3 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
              >
                {resumeButtonLabel}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
