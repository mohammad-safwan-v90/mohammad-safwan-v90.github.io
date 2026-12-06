import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FileText, Menu, Search, Shield, X } from 'lucide-react';
import { siteContent } from '../content/siteContent';
import { SectionId } from '../types/portfolio';
import { SOC_EASE } from './MotionPrimitives';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
  onOpenCommandPalette: () => void;
  onTriggerResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenCommandPalette,
  onTriggerResume,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setScrollProgress(ratio);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent, id: SectionId) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Scroll progress indicator */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#0D1628]"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      >
        <div
          className="h-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-[#24334D] bg-[#080D18]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-16">
          {/* Brand Zone */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2.5 text-[#F8FAFC] hover:text-[#22D3EE] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#22D3EE]/50 bg-[#0D1628]">
              <Shield className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <span className="sr-only">{siteContent.personal.monogram}</span>
            </span>
            <span className="font-display text-base font-semibold tracking-tight">
              {siteContent.personal.shortName}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {siteContent.navigation.map((item) => {
              const isActive =
                activeSection === item.id ||
                (activeSection === 'certifications' && item.id === 'education');
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#22D3EE]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ duration: 0.25, ease: SOC_EASE }}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#22D3EE]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Zone */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open quick navigation command palette"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-[#24334D] bg-[#0D1628] px-3 py-2 text-xs font-medium text-[#94A3B8] hover:border-[#3B82F6] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0"
            >
              <Search className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
              <span>Quick Jump</span>
              <kbd className="rounded border border-[#24334D] bg-[#080D18] px-1.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                Ctrl K
              </kbd>
            </button>

            {siteContent.resume.enabled && (
              <button
                type="button"
                onClick={onTriggerResume}
                className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-[#F8FAFC] hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#24334D] bg-[#0D1628] text-[#F8FAFC] hover:border-[#22D3EE] transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: SOC_EASE }}
              className="lg:hidden overflow-hidden border-t border-[#24334D] bg-[#0D1628] px-4 py-4"
            >
              <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
                {siteContent.navigation.map((item) => {
                  const isActive =
                    activeSection === item.id ||
                    (activeSection === 'certifications' && item.id === 'education');
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#111D32] text-[#22D3EE] border border-[#22D3EE]/40'
                          : 'text-[#94A3B8] hover:bg-[#111D32] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#24334D] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg border border-[#24334D] bg-[#080D18] px-4 py-2.5 text-xs font-medium text-[#F8FAFC]"
                >
                  <Search className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span>Quick Jump</span>
                </button>

                {siteContent.resume.enabled && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onTriggerResume();
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-[#F8FAFC]"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Resume</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
