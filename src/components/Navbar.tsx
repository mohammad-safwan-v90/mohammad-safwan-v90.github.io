import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data';

const smoothScrollTo = (targetPosition: number, duration: number = 450) => {
  const startPosition = window.scrollY;
  const distance = targetPosition - startPosition;
  if (distance === 0) return;

  let startTime: number | null = null;

  const easeOutCubic = (t: number) => (--t) * t * t + 1;

  const animation = (currentTime: number) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const run = easeOutCubic(Math.min(timeElapsed / duration, 1));
    
    window.scrollTo(0, startPosition + distance * run);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  };

  requestAnimationFrame(animation);
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Project', id: 'projects' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' },
  ];

  const activeSectionRef = useRef(activeSection);
  const isScrollingToSectionRef = useRef<string | null>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastClickTimeRef = useRef<number>(0);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    // Keep track of the visible height of each section in the viewport
    const visibleHeights: Record<string, number> = {};

    const observerOptions = {
      // Offset by the height of the fixed navbar (approx 85px) and 20% from the bottom for a centered focus region
      rootMargin: '-85px 0px -20% 0px',
      // High resolution thresholds to capture precise scroll transitions
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      const now = performance.now();
      const clickTime = lastClickTimeRef.current;

      entries.forEach((entry) => {
        const id = entry.target.id;
        if (entry.isIntersecting) {
          visibleHeights[id] = entry.intersectionRect.height;
        } else {
          visibleHeights[id] = 0;
        }
      });

      // If we are actively scrolling to a clicked section, skip updating activeState to prevent overrides
      if (isScrollingToSectionRef.current !== null || now - clickTime < 550) {
        return;
      }

      // Find the section with the maximum visible height in our viewport bounds
      let dominantSection = activeSectionRef.current;
      let maxVisibleHeight = 0;

      navItems.forEach((item) => {
        const height = visibleHeights[item.id] || 0;
        if (height > maxVisibleHeight) {
          maxVisibleHeight = height;
          dominantSection = item.id;
        }
      });

      // Special boundary checks
      // 1. If we are near the very top of the page, force 'home'
      if (window.scrollY < 50) {
        dominantSection = 'home';
      } 
      // 2. If we are near the very bottom of the page, force 'contact'
      else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        dominantSection = 'contact';
      }

      // Hysteresis / debouncing to prevent rapid flickering near boundaries
      if (dominantSection !== activeSectionRef.current) {
        if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);
        debounceTimeoutRef.current = setTimeout(() => {
          if (isScrollingToSectionRef.current !== null || performance.now() - lastClickTimeRef.current < 550) {
            return;
          }
          // Re-evaluate boundaries inside timeout to avoid stale values
          if (window.scrollY < 50) {
            setActiveSection('home');
          } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
            setActiveSection('contact');
          } else {
            setActiveSection(dominantSection);
          }
        }, 60); // 60ms is responsive yet entirely eliminates rapid switching/flickering
      }
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe each section element
    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    // Lightweight scroll listener for boundary overrides (top/bottom) and scrolled state ONLY
    // No layout queries or getBoundingClientRect!
    const handleScrollState = () => {
      setIsScrolled(window.scrollY > 20);

      // Skip updating active section during active link clicks
      if (isScrollingToSectionRef.current !== null || performance.now() - lastClickTimeRef.current < 550) {
        return;
      }

      if (window.scrollY < 50) {
        if (activeSectionRef.current !== 'home') {
          setActiveSection('home');
        }
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        if (activeSectionRef.current !== 'contact') {
          setActiveSection('contact');
        }
      }
    };

    window.addEventListener('scroll', handleScrollState, { passive: true });
    window.addEventListener('resize', handleScrollState, { passive: true });

    // Run initial scroll state check
    handleScrollState();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollState);
      window.removeEventListener('resize', handleScrollState);
      if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);

    // Set active section immediately for an ultra-responsive instant indicator transition
    setActiveSection(id);
    isScrollingToSectionRef.current = id;
    lastClickTimeRef.current = performance.now();
    
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    if (debounceTimeoutRef.current) clearTimeout(debounceTimeoutRef.current);
    
    scrollTimeoutRef.current = setTimeout(() => {
      isScrollingToSectionRef.current = null;
    }, 550); // perfectly matches the fast 450ms smooth scroll plus a small buffer

    // Scroll immediately for real-time instantaneous visual feedback
    const element = document.getElementById(id);
    if (element) {
      const offset = id === 'home' ? 0 : 80; // No offset needed for home/hero section
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const targetPosition = Math.max(0, elementPosition - offset);

      smoothScrollTo(targetPosition, 450);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 py-4 transition-all duration-300">
      <div className={`max-w-5xl mx-auto flex items-center justify-between transition-all duration-300 ${
        isScrolled
          ? 'bg-[#111111]/90 border border-white/5 shadow-[0_10px_40px_rgba(0,0,0,0.8)] rounded-full backdrop-blur-md py-3 px-8 mx-4 lg:mx-auto'
          : 'bg-transparent border border-transparent py-3 px-6'
      }`}>
        {/* Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center space-x-2 text-left focus:outline-none cursor-pointer"
        >
          <span className="font-display font-bold text-lg md:text-xl tracking-tight text-white flex items-center">
            M. SAFWAN<span className="text-brand">.</span>
          </span>
        </button>

        {/* Desktop Nav Items */}
        <nav 
          onMouseLeave={() => setHoveredItem(null)}
          className="hidden md:flex items-center space-x-1 bg-neutral-900/60 border border-white/5 py-1 px-1.5 rounded-full backdrop-blur-md relative"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const isHovered = hoveredItem === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                onMouseEnter={() => setHoveredItem(item.id)}
                className={`font-display text-xs lg:text-sm font-semibold tracking-wider transition-colors duration-300 relative py-2 px-3.5 rounded-full cursor-pointer focus:outline-none ${
                  isActive ? 'text-white' : 'text-text-secondary hover:text-white'
                }`}
              >
                {/* Hover Pill Background */}
                {isHovered && (
                  <motion.div
                    layoutId="hoverPill"
                    className="absolute inset-0 bg-white/[0.04] rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                
                {/* Active Capsule Accent */}
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-brand/5 border border-brand/10 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}

                <span className="relative z-10">{item.label}</span>

                {/* Underline Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-gradient-to-r from-brand to-[#FF6A6A] rounded-full shadow-[0_1px_6px_rgba(255,77,90,0.6)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Call to Action */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollToSection('contact')}
            className="font-display text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand to-brand-hover px-6 py-3 rounded-full hover:shadow-[0_4px_20px_rgba(255,77,90,0.4)] transition-all duration-300 flex items-center space-x-2 group cursor-pointer"
          >
            <span>Hire Me</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white hover:text-brand transition-colors p-2 focus:outline-none cursor-pointer"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mx-4 mt-2 bg-[#111111]/95 border border-white/5 rounded-3xl overflow-hidden shadow-2xl absolute left-0 right-0 top-full"
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left font-display text-base font-bold py-2.5 px-4 rounded-xl transition-all relative flex items-center justify-between cursor-pointer group ${
                      isActive ? 'text-brand bg-brand/5' : 'text-text-secondary hover:text-white hover:bg-white/[0.02]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeMobileIndicator"
                        className="absolute left-0 top-2 bottom-2 w-1 bg-brand rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${
                      isActive ? 'translate-x-0 opacity-100 text-brand' : 'opacity-0 -translate-x-2 group-hover:opacity-40 group-hover:translate-x-0'
                    }`} />
                  </button>
                );
              })}
              <div className="pt-4 border-t border-border-subtle">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full text-center font-display text-sm font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand to-brand-hover py-3 rounded-full hover:shadow-[0_4px_20px_rgba(255,77,90,0.4)] transition-all cursor-pointer"
                >
                  Hire Me
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
